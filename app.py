"""
MarketMind-AI: Customer Segmentation & Personalized Marketing Intelligence Platform
B.Tech Capstone Project
"""

import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
import sqlite3
import hashlib
import os

# Page configuration
st.set_page_config(
    page_title="MarketMind-AI | Customer Intelligence",
    page_icon="🧠",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom Styling
st.markdown("""
<style>
    .main { background-color: #0b0f19; }
    .stMetric { background-color: #111827; border: 1px solid #1f2937; border-radius: 10px; padding: 12px; }
    div[data-testid="stSidebarNav"] { display: none; }
    .css-1d391kg { padding-top: 1rem; }
    h1, h2, h3 { color: #f3f4f6; font-family: 'Inter', sans-serif; }
</style>
""", unsafe_allow_html=True)

# Database Initialization for Auth
def init_db():
    os.makedirs('database', exist_ok=True)
    conn = sqlite3.connect('database/marketmind.db')
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT UNIQUE,
            password_hash TEXT,
            role TEXT
        )
    ''')
    # Default admin user: admin@marketmind.ai / MarketMind@123
    admin_hash = hashlib.sha256('MarketMind@123'.encode()).hexdigest()
    c.execute('INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
              ('Admin User', 'admin@marketmind.ai', admin_hash, 'Admin'))
    conn.commit()
    conn.close()

init_db()

def authenticate(email, password):
    conn = sqlite3.connect('database/marketmind.db')
    c = conn.cursor()
    pwd_hash = hashlib.sha256(password.encode()).hexdigest()
    c.execute('SELECT name, email, role FROM users WHERE email = ? AND password_hash = ?', (email, pwd_hash))
    user = c.fetchone()
    conn.close()
    return user

def register_user(name, email, password):
    try:
        conn = sqlite3.connect('database/marketmind.db')
        c = conn.cursor()
        pwd_hash = hashlib.sha256(password.encode()).hexdigest()
        c.execute('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
                  (name, email, pwd_hash, 'Marketing Lead'))
        conn.commit()
        conn.close()
        return True, "Account created successfully! Please login."
    except sqlite3.IntegrityError:
        return False, "An account with this email already exists."

# Session State Initialization
if 'authenticated' not in st.session_state:
    st.session_state.authenticated = True
    st.session_state.user = ('Admin User', 'admin@marketmind.ai', 'Admin')

if 'current_tab' not in st.session_state:
    st.session_state.current_tab = 'Overview'

# Load Indian Dataset
@st.cache_data
def load_data():
    csv_path = 'data/indian_customers.csv'
    if not os.path.exists(csv_path):
        import subprocess
        subprocess.run(['python', 'scripts/generate_indian_data.py'], capture_output=True)
    
    if os.path.exists(csv_path):
        return pd.read_csv(csv_path)
    else:
        # Fallback inline generation if file not yet written
        from scripts.generate_indian_data import generate_dataset
        generate_dataset(1000, csv_path)
        return pd.read_csv(csv_path)

df = load_data()

# Login Screen if not authenticated
if not st.session_state.authenticated:
    st.markdown("<h2 style='text-align: center;'>🧠 MarketMind-AI</h2>", unsafe_allow_html=True)
    st.markdown("<p style='text-align: center; color: #9ca3af;'>Understand Every Customer. Predict Every Move.</p>", unsafe_allow_html=True)
    
    tab1, tab2 = st.tabs(["Login", "Create Account"])
    with tab1:
        email = st.text_input("Email / Username", value="admin@marketmind.ai")
        pwd = st.text_input("Password", type="password", value="MarketMind@123")
        if st.button("Login to Platform", use_container_width=True):
            user = authenticate(email, pwd)
            if user:
                st.session_state.authenticated = True
                st.session_state.user = user
                st.rerun()
            else:
                st.error("Invalid credentials. Use demo: admin@marketmind.ai / MarketMind@123")
                
    with tab2:
        r_name = st.text_input("Full Name")
        r_email = st.text_input("Email")
        r_pwd = st.text_input("Password", type="password")
        r_pwd2 = st.text_input("Confirm Password", type="password")
        if st.button("Create Account", use_container_width=True):
            if r_pwd != r_pwd2:
                st.error("Passwords do not match")
            else:
                ok, msg = register_user(r_name, r_email, r_pwd)
                if ok:
                    st.success(msg)
                else:
                    st.error(msg)
    st.stop()

# Sidebar Navigation
with st.sidebar:
    st.markdown("### 🧠 MarketMind-AI")
    st.caption("Marketing Intelligence Platform")
    
    nav_options = [
        "Overview",
        "Customer 360°",
        "Customer Lifetime Value",
        "Customer Churn Signal",
        "Campaign Recommendation",
        "What-If Simulator"
    ]
    
    selected_nav = st.radio("Navigation", nav_options, index=nav_options.index(st.session_state.current_tab))
    st.session_state.current_tab = selected_nav
    
    st.markdown("---")
    st.markdown(f"**User:** {st.session_state.user[0]}")
    st.caption(f"Role: {st.session_state.user[2]}")
    if st.button("Logout"):
        st.session_state.authenticated = False
        st.rerun()

# ----------------- MODULE ROUTING -----------------

if st.session_state.current_tab == "Overview":
    st.title("Executive Overview")
    st.caption("Comprehensive customer intelligence across 15 Indian metropolitan regions")
    
    # Top KPI Cards
    k1, k2, k3, k4, k5 = st.columns(5)
    total_cust = len(df)
    avg_clv = int(df['clv_inr'].mean())
    high_churn = len(df[df['churn_risk_level'].isin(['High Risk', 'Critical Risk'])])
    avg_order_val = int(df['avg_order_value_inr'].mean())
    
    k1.metric("Total Customers", f"{total_cust:,}")
    k2.metric("Average CLV", f"₹{avg_clv:,}")
    k3.metric("High Churn Risk", f"{high_churn:,}", f"{(high_churn/total_cust)*100:.1f}%")
    k4.metric("Active Campaigns", f"{total_cust:,}")
    k5.metric("Average Order Value", f"₹{avg_order_val:,}")
    
    st.markdown("---")
    
    c1, c2 = st.columns([1, 1])
    with c1:
        st.subheader("Churn Risk Distribution")
        fig_pie = px.pie(df, names='churn_risk_level', color='churn_risk_level',
                         color_discrete_map={'Low Risk': '#10b981', 'Medium Risk': '#f59e0b', 'High Risk': '#f97316', 'Critical Risk': '#ef4444'})
        st.plotly_chart(fig_pie, use_container_width=True)
        
    with c2:
        st.subheader("Customer RFM Segments")
        fig_bar = px.bar(df['rfm_segment'].value_counts().reset_index(), x='rfm_segment', y='count',
                         labels={'rfm_segment': 'Segment', 'count': 'Customers'}, color='rfm_segment')
        st.plotly_chart(fig_bar, use_container_width=True)

elif st.session_state.current_tab == "Customer 360°":
    st.title("Customer 360° Profile")
    st.caption("Individual customer behavioral history, RFM health, and intelligence summary")
    
    customer_ids = df['customer_id'] + " - " + df['customer_name'] + " (" + df['city'] + ")"
    selected = st.selectbox("Select Customer to Inspect", customer_ids)
    selected_id = selected.split(" - ")[0]
    cust = df[df['customer_id'] == selected_id].iloc[0]
    
    # 360 Profile Card
    st.markdown(f"### {cust['customer_name']} (`{cust['customer_id']}`)")
    st.write(f"📍 **Location:** {cust['city']}, {cust['state']} ({cust['pin_code']}) | 👤 **Demographics:** {cust['age']} yrs, {cust['gender']} | 📧 {cust['email']} | 📞 {cust['phone']}")
    
    m1, m2, m3, m4 = st.columns(4)
    m1.metric("Total Orders", cust['total_orders'])
    m2.metric("Total Spending", f"₹{int(cust['total_spending_inr']):,}")
    m3.metric("Predicted CLV", f"₹{int(cust['clv_inr']):,}", cust['clv_tier'])
    m4.metric("Churn Risk", f"{int(cust['churn_probability']*100)}%", cust['churn_risk_level'])
    
    st.info(f"**AI Customer Intelligence Summary:**\n\n{cust['customer_name']} is a {cust['clv_tier']} customer from {cust['city']} with {cust['total_orders']} lifetime orders in {cust['favorite_category']}. Last purchase was {cust['days_since_last_purchase']} days ago.")
    
    st.markdown("#### Recommended Marketing Action")
    st.success(f"**Campaign:** {cust['recommended_campaign']}\n\n**Suggested Offer:** {cust['suggested_offer']}")

elif st.session_state.current_tab == "Customer Lifetime Value":
    st.title("Customer Lifetime Value (CLV)")
    st.markdown("""
    **Calculation Formula:**
    `CLV = Average Order Value (₹) × Purchase Frequency (Annual) × Expected Lifespan (Years) × Retention Factor`
    """)
    
    k1, k2, k3, k4 = st.columns(4)
    k1.metric("Average CLV", f"₹{int(df['clv_inr'].mean()):,}")
    k2.metric("Median CLV", f"₹{int(df['clv_inr'].median()):,}")
    k3.metric("Highest Customer CLV", f"₹{int(df['clv_inr'].max()):,}")
    k4.metric("VIP Cohort Count", len(df[df['clv_tier'] == 'VIP']))
    
    fig_clv = px.histogram(df, x='clv_inr', color='clv_tier', nbins=30,
                           title="CLV Distribution Across Tiers (INR ₹)",
                           labels={'clv_inr': 'Customer Lifetime Value (₹)'})
    st.plotly_chart(fig_clv, use_container_width=True)
    
    st.dataframe(df[['customer_id', 'customer_name', 'city', 'total_orders', 'total_spending_inr', 'clv_inr', 'clv_tier']].head(50))

elif st.session_state.current_tab == "Customer Churn Signal":
    st.title("Customer Churn Signal & Risk Predictor")
    st.caption("Explainable behavioral machine learning signals predicting customer dormancy")
    
    c1, c2 = st.columns([2, 1])
    with c1:
        st.subheader("Churn Probability Distribution")
        fig_churn = px.histogram(df, x='churn_probability', color='churn_risk_level', nbins=20,
                                 color_discrete_map={'Low Risk': '#10b981', 'Medium Risk': '#f59e0b', 'High Risk': '#f97316', 'Critical Risk': '#ef4444'})
        st.plotly_chart(fig_churn, use_container_width=True)
    with c2:
        st.subheader("Critical Risk Summary")
        crit = df[df['churn_risk_level'] == 'Critical Risk']
        st.metric("Critical Risk Customers", len(crit))
        st.metric("Total Revenue at Risk", f"₹{int(crit['clv_inr'].sum()):,}")
        
    st.dataframe(df[['customer_id', 'customer_name', 'city', 'days_since_last_purchase', 'total_orders', 'clv_inr', 'churn_probability', 'churn_risk_level']])

elif st.session_state.current_tab == "Campaign Recommendation":
    st.title("Campaign Recommendation Engine")
    st.caption("AI-driven personalized marketing strategies based on RFM and churn scores")
    
    camp_counts = df['recommended_campaign'].value_counts().reset_index()
    fig_camp = px.bar(camp_counts, x='recommended_campaign', y='count', color='recommended_campaign',
                      labels={'recommended_campaign': 'Campaign Type', 'count': 'Target Customers'})
    st.plotly_chart(fig_camp, use_container_width=True)
    
    st.dataframe(df[['customer_id', 'customer_name', 'city', 'clv_tier', 'recommended_campaign', 'suggested_offer', 'campaign_priority']])

elif st.session_state.current_tab == "What-If Simulator":
    st.title("What-If Marketing Simulator")
    st.caption("Interactive scenario modeling and expected ROI forecasting")
    
    s1, s2 = st.columns([1, 1])
    with s1:
        discount = st.slider("Discount (%)", 0, 50, 15)
        reach = st.slider("Campaign Reach (%)", 1, 100, 50)
        conversion = st.slider("Expected Conversion Improvement (%)", 0, 100, 30)
        retention = st.slider("Retention Improvement (%)", 0, 50, 20)
        cost_per_cust = st.slider("Campaign Cost Per Customer (₹)", 0, 2000, 150)
        
    # Simulator calculations
    total_cust = len(df)
    at_risk = len(df[df['churn_risk_level'].isin(['High Risk', 'Critical Risk'])])
    before_rev = df['total_spending_inr'].sum()
    
    reached_cust = int(total_cust * (reach / 100))
    reached_at_risk = int(at_risk * (reach / 100))
    
    retained_cust = int(reached_at_risk * (retention / 100) * (0.85 + (discount / 50) * 0.4))
    after_at_risk = max(0, at_risk - retained_cust)
    
    avg_aov = df['avg_order_value_inr'].mean()
    saved_rev = retained_cust * avg_aov * 2.8 * (1 - (discount / 100) * 0.5)
    repeat_rev = (reached_cust - reached_at_risk) * (conversion / 100) * 0.65 * avg_aov * (1 - (discount / 100) * 0.35)
    
    incremental_rev = int(saved_rev + repeat_rev)
    after_rev = before_rev + incremental_rev
    
    direct_cost = reached_cust * cost_per_cust
    subsidy_cost = int(incremental_rev * ((discount / 100) * 0.6))
    total_cost = direct_cost + subsidy_cost
    net_profit = incremental_rev - total_cost
    roi = int((net_profit / total_cost) * 100) if total_cost > 0 else 0
    
    with s2:
        st.markdown("### Projected Marketing Impact")
        r1, r2 = st.columns(2)
        r1.metric("Incremental Revenue", f"+₹{incremental_rev:,}")
        r2.metric("Campaign Budget", f"₹{total_cost:,}")
        
        r3, r4 = st.columns(2)
        r3.metric("Net Profit", f"+₹{net_profit:,}", f"{roi}% ROI")
        r4.metric("Customers Retained", f"{retained_cust:,}")
        
    # Chart
    comp_df = pd.DataFrame({
        'State': ['Before Campaign', 'Post-Simulation'],
        'At Risk Customers': [at_risk, after_at_risk]
    })
    fig_sim = px.bar(comp_df, x='State', y='At Risk Customers', color='State',
                     color_discrete_map={'Before Campaign': '#ef4444', 'Post-Simulation': '#10b981'})
    st.plotly_chart(fig_sim, use_container_width=True)
