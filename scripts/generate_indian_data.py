"""
MarketMind-AI: Indian E-Commerce Customer Dataset Generator
Generates realistic Indian customer transactions, behavioral profiles,
RFM metrics, CLV, and churn signals for 5,000+ records.
"""

import os
import random
import csv
from datetime import datetime, timedelta

FIRST_NAMES_FEMALE = [
    'Priya', 'Sneha', 'Ananya', 'Deepika', 'Pooja', 'Neha', 'Kavita', 'Meera',
    'Tanvi', 'Ritu', 'Manpreet', 'Divya', 'Shreya', 'Aishwarya', 'Swati', 'Aditi',
    'Radhika', 'Isha', 'Bhavna', 'Sunita', 'Nandini', 'Pallavi', 'Sangeeta', 'Gayatri'
]

FIRST_NAMES_MALE = [
    'Rajesh', 'Aarav', 'Vikram', 'Rohan', 'Karthik', 'Aditya', 'Amitav', 'Harish',
    'Suresh', 'Manish', 'Nikhil', 'Arjun', 'Siddharth', 'Varun', 'Pranav', 'Abhishek',
    'Gaurav', 'Alok', 'Deepak', 'Sanjay', 'Rahul', 'Vivek', 'Sachin', 'Manoj'
]

LAST_NAMES = [
    'Sharma', 'Patel', 'Reddy', 'Mehta', 'Iyer', 'Singh', 'Nair', 'Deshmukh',
    'Verma', 'Raman', 'Gupta', 'Joshi', 'Pillai', 'Roy', 'Nambiar', 'Kumar',
    'Kulkarni', 'Menon', 'Sen', 'Kaur', 'Chopra', 'Bhatt', 'Rao', 'Banerjee',
    'Choudhury', 'Aggarwal', 'Mishra', 'Pandey', 'Saxena', 'Mukherjee'
]

INDIAN_CITIES = [
    ('Bengaluru', 'Karnataka', '5600'),
    ('Mumbai', 'Maharashtra', '4000'),
    ('Delhi', 'Delhi NCR', '1100'),
    ('Hyderabad', 'Telangana', '5000'),
    ('Pune', 'Maharashtra', '4110'),
    ('Chennai', 'Tamil Nadu', '6000'),
    ('Vijayawada', 'Andhra Pradesh', '5200'),
    ('Visakhapatnam', 'Andhra Pradesh', '5300'),
    ('Kolkata', 'West Bengal', '7000'),
    ('Ahmedabad', 'Gujarat', '3800'),
    ('Jaipur', 'Rajasthan', '3020'),
    ('Kochi', 'Kerala', '6820'),
    ('Coimbatore', 'Tamil Nadu', '6410'),
    ('Lucknow', 'Uttar Pradesh', '2260'),
    ('Indore', 'Madhya Pradesh', '4520')
]

CATEGORIES = [
    'Ethnic & Festive Wear',
    'Smartphones & Gadgets',
    'Ayurvedic & Beauty Care',
    'Gourmet & Daily Grocery',
    'Home Decor & Kitchenware',
    'Health & Fitness Supplements'
]

PAYMENT_METHODS = [
    'UPI (GPay/PhonePe)',
    'Credit/Debit Card',
    'Net Banking',
    'Cash on Delivery (COD)',
    'Paytm Wallet'
]

def generate_dataset(num_records=5000, output_file='data/indian_customers.csv'):
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    random.seed(42891)
    
    now = datetime(2026, 8, 24)
    rows = []
    
    headers = [
        'customer_id', 'customer_name', 'age', 'gender', 'city', 'state', 'pin_code',
        'phone', 'email', 'favorite_category', 'total_orders', 'total_spending_inr',
        'avg_order_value_inr', 'days_since_last_purchase', 'last_purchase_date',
        'purchase_frequency', 'rfm_segment', 'clv_inr', 'clv_tier',
        'churn_probability', 'churn_risk_level', 'campaign_priority',
        'recommended_campaign', 'suggested_offer'
    ]
    
    for i in range(num_records):
        cust_id = f"IND{10001 + i}"
        is_female = random.random() > 0.48
        first_name = random.choice(FIRST_NAMES_FEMALE) if is_female else random.choice(FIRST_NAMES_MALE)
        last_name = random.choice(LAST_NAMES)
        name = f"{first_name} {last_name}"
        
        city, state, pin_pref = random.choice(INDIAN_CITIES)
        pin_code = f"{pin_pref}{random.randint(10, 89)}"
        phone = f"+91 98{random.randint(10000000, 99999999)}"
        email = f"{first_name.lower()}.{last_name.lower()}{random.randint(10, 89)}@gmail.com"
        age = random.randint(21, 65)
        fav_cat = random.choice(CATEGORIES)
        
        # Behavioral score
        score = random.random()
        if score > 0.82:
            total_orders = random.randint(14, 35)
            aov = random.randint(2400, 8200)
            recency = random.randint(2, 25)
        elif score > 0.58:
            total_orders = random.randint(7, 13)
            aov = random.randint(1800, 5000)
            recency = random.randint(10, 42)
        elif score > 0.38:
            total_orders = random.randint(4, 7)
            aov = random.randint(1200, 3200)
            recency = random.randint(20, 60)
        elif score > 0.16:
            total_orders = random.randint(3, 8)
            aov = random.randint(1500, 4000)
            recency = random.randint(65, 110)
        else:
            total_orders = random.randint(1, 3)
            aov = random.randint(800, 2200)
            recency = random.randint(125, 180)
            
        total_spending = total_orders * aov
        freq = round(total_orders / 1.5, 1)
        last_date = (now - timedelta(days=recency)).strftime('%Y-%m-%d')
        
        # RFM Segment
        if recency <= 35 and total_orders >= 12 and total_spending >= 35000:
            segment = 'Champions'
        elif recency <= 50 and total_orders >= 6:
            segment = 'Loyal Customers'
        elif recency <= 60 and total_orders >= 3:
            segment = 'Potential Loyalists'
        elif recency > 60 and total_orders >= 3:
            segment = 'At Risk'
        else:
            segment = 'Lost Customers'
            
        # CLV calculation
        retention = max(0.35, min(0.95, 1 - (recency / 220) * 0.5))
        lifespan = 4.2 if segment == 'Champions' else 3.5 if segment == 'Loyal Customers' else 2.8 if segment == 'Potential Loyalists' else 2.0 if segment == 'At Risk' else 1.2
        calc_clv = int(aov * freq * lifespan * retention)
        clv = max(total_spending, calc_clv)
        
        # Tier
        if clv >= 75000:
            tier = 'VIP'
        elif clv >= 30000:
            tier = 'High Value'
        elif clv >= 10000:
            tier = 'Medium Value'
        else:
            tier = 'Low Value'
            
        # Churn score
        churn_raw = (recency / 180) * 0.5 + max(0, 1 - (total_orders / 15)) * 0.25 + (random.random() * 0.1 - 0.05)
        churn_prob = max(0.04, min(0.98, round(churn_raw, 2)))
        
        if churn_prob <= 0.30:
            risk = 'Low Risk'
        elif churn_prob <= 0.60:
            risk = 'Medium Risk'
        elif churn_prob <= 0.80:
            risk = 'High Risk'
        else:
            risk = 'Critical Risk'
            
        # Campaign
        if tier == 'VIP' and risk != 'Low Risk':
            campaign = 'VIP Win-Back'
            offer = '₹750 Instant UPI Cashback + Dedicated Concierge'
            priority = random.randint(88, 99)
        elif tier == 'VIP' or segment == 'Champions':
            campaign = 'VIP Exclusive Preview'
            offer = 'Early Access to Festive Collection + 20% Privilege Pass'
            priority = random.randint(80, 95)
        elif risk in ['Critical Risk', 'High Risk']:
            campaign = 'Win-Back Re-Activation'
            offer = 'Flat 25% Off (Code: NAMASTE25) + Free Express Shipping'
            priority = random.randint(75, 95)
        elif segment == 'Loyal Customers':
            campaign = 'Loyalty Reward Campaign'
            offer = '500 Extra Loyalty Points on orders above ₹1,499'
            priority = random.randint(65, 85)
        elif segment == 'Potential Loyalists':
            campaign = 'Personalized Discount Campaign'
            offer = f'15% Discount on {fav_cat} + Free Festive Gift'
            priority = random.randint(60, 80)
        else:
            campaign = 'Re-Engagement Campaign'
            offer = 'Flat ₹300 Discount Voucher valid for 7 days'
            priority = random.randint(45, 70)
            
        rows.append([
            cust_id, name, age, 'Female' if is_female else 'Male', city, state, pin_code,
            phone, email, fav_cat, total_orders, total_spending, aov, recency,
            last_date, freq, segment, clv, tier, churn_prob, risk, priority,
            campaign, offer
        ])
        
    with open(output_file, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
        
    print(f"Generated {num_records} Indian customer records to {output_file}")

if __name__ == '__main__':
    generate_dataset()
