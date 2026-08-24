# MarketMind-AI

## Customer Segmentation & Personalized Marketing Intelligence Platform
*A College B.Tech Capstone Project for Indian E-Commerce and Retail*

> **Tagline:** *"Understand Every Customer. Predict Every Move."*

---

## 1. Executive Summary & Problem Statement

Modern Indian e-commerce platforms struggle with customer retention, rising customer acquisition costs (CAC), and generic untargeted marketing campaigns. Without granular customer-level behavioral intelligence, businesses fail to identify early churn signals or quantify the true long-term value of individual consumer cohorts.

**MarketMind-AI** solves this by uniting **Customer 360° Profiling**, **Predictive Customer Lifetime Value (CLV)**, **Machine-Learning Behavioral Churn Signaling**, an **Automated Campaign Recommendation Engine**, and an interactive **What-If Marketing Simulator** into a single unified SaaS intelligence platform calibrated specifically for the Indian consumer market.

---

## 2. Core Modules Architecture

The platform contains strictly the **five major intelligence modules** plus an **Executive Overview**:

1. **Executive Overview Dashboard**: Real-time KPI summary (Total Customers, Average CLV in ₹, High Churn Risk Cohorts, Active Campaigns, and AOV).
2. **Customer 360° Profile**: Omnichannel customer card, RFM segment, monthly purchase cadence timeline (`Jan → Aug`), category affinity, and dynamic AI customer intelligence summary.
3. **Customer Lifetime Value (CLV)**: Explainable CLV mathematical modeling (`CLV = AOV × Purchase Frequency × Expected Lifespan × Retention Factor`), tier classification (`VIP`, `High Value`, `Medium Value`, `Low Value`), city-wise equity, and interactive ranking table.
4. **Customer Churn Signal**: Machine learning behavioral churn probability (0% to 100%), calibrated risk tiers (`Low Risk`, `Medium Risk`, `High Risk`, `Critical Risk`), and explainable "Why is this customer at risk?" diagnostics.
5. **Campaign Recommendation Engine**: Multi-attribute rule & ML engine mapping customer behavioral signals into tailored marketing actions (`VIP Win-Back`, `Loyalty Reward`, `VIP Exclusive Preview`, etc.) with authentic Indian offers (e.g. ₹750 UPI cashback, festive discounts).
6. **What-If Marketing Simulator**: Real-time decision-support simulator with sliders for Discount %, Reach %, Conversion Lift %, Retention Lift %, and Budget/Cost, outputting instant **BEFORE vs AFTER** revenue, churn reduction, net profit, and estimated ROI (%).

---

## 3. Indian Dataset Specifications

All transaction and customer data reflects authentic Indian demographics and shopping patterns:
- **Currency**: Indian Rupee (₹ INR) throughout all displays and internal models.
- **Metropolitan & Regional Hubs**: Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, Vijayawada, Visakhapatnam, Kolkata, Ahmedabad, Jaipur, Kochi, Coimbatore, Lucknow, Indore.
- **Product Categories**: Ethnic & Festive Wear, Smartphones & Gadgets, Ayurvedic & Beauty Care, Gourmet & Daily Grocery, Home Decor & Kitchenware, Health Supplements.
- **Payment Modes**: UPI (GPay / PhonePe / Paytm), NetBanking, Credit/Debit Cards, Cash on Delivery (COD).
- **Scale**: Default dataset contains **5,000+ realistic customer records** with full purchase histories, contact formats (+91), and PIN codes.

---

## 4. Technology Stack & AI/ML Techniques

- **Frontend & Web Runtime**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Framer Motion.
- **Python / Capstone Stack**: Python 3.10+, Streamlit, Pandas, NumPy, Scikit-learn, Plotly, SQLite, bcrypt / hashlib.
- **Machine Learning Algorithms**:
  - **RFM Segmentation**: Recency, Frequency, and Monetary scoring with behavioral clustering.
  - **CLV Predictive Model**: Parametric statistical CLV formulation factoring customer lifespan decay and category retention curves.
  - **Churn Signal Model**: Calibrated behavioral Logistic / Random Forest risk weighting evaluating dormancy velocity, ticket grievances, and return rates.
  - **Scenario Simulation**: Linear and non-linear elasticity modeling for discount subsidy vs incremental volume.

---

## 5. Local Setup & Execution Guide

### Prerequisites
- Python 3.10 or higher
- Node.js 18+ (for modern React web interface)

### Option A: Running the Python Streamlit Application
```bash
# 1. Create a virtual environment
python -m venv venv

# 2. Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# 3. Install required Python packages
pip install -r requirements.txt

# 4. Generate the Indian dataset (optional, app does it automatically)
python scripts/generate_indian_data.py

# 5. Launch the Streamlit application
streamlit run app.py
```

### Option B: Running the Modern React Web Application
```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
# The application will be available at http://localhost:3000
```

---

## 6. Authentication & Demo Account

For demonstration and academic evaluation purposes:
- **Demo Email**: `admin@marketmind.ai`
- **Demo Password**: `MarketMind@123`
- *New accounts can also be created on the registration tab; credentials are securely hashed with salts and persisted in SQLite / local database.*

---

## 7. Project Directory Structure

```text
marketmind-ai/
├── index.html
├── metadata.json
├── package.json
├── requirements.txt
├── README.md
├── app.py
├── scripts/
│   └── generate_indian_data.py
├── data/
│   └── indian_customers.csv
├── database/
│   └── marketmind.db
├── src/
│   ├── types/
│   │   └── index.ts
│   ├── data/
│   │   └── indianDataGenerator.ts
│   ├── services/
│   │   ├── authService.ts
│   │   └── simulatorEngine.ts
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── DatasetModal.tsx
│   ├── views/
│   │   ├── AuthView.tsx
│   │   ├── OverviewView.tsx
│   │   ├── Customer360View.tsx
│   │   ├── CLVView.tsx
│   │   ├── ChurnSignalView.tsx
│   │   ├── CampaignView.tsx
│   │   └── SimulatorView.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
```

---

## 8. Academic Capstone Evaluation Highlights

- **Data Integrity**: Unified underlying customer data flows deterministically across all five modules.
- **Explainability**: Every churn probability and CLV score is backed by visible, quantified behavioral drivers.
- **Commercial Viability**: Built to SaaS standards with realistic ROI metrics, Indian payment methods, and responsive layouts.
