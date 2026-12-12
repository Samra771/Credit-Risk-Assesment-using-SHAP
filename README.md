# Credit Risk Assessment Using XGBoost and SHAP

An end-to-end machine learning application for assessing credit risk and predicting the probability of loan default using XGBoost and Explainable AI (SHAP).

## Live Demo

**[Launch Credit Risk Assessment Application](https://credit-risk-assesment-using-shap-yqqu.onrender.com)**

**[FastAPI Documentation](https://credit-risk-assesment-using-shap-yqqu.onrender.com/docs)**

## Project Overview

Credit risk assessment is a critical challenge in the banking and financial services industry. This project demonstrates how machine learning can support data-driven lending decisions by estimating the probability of loan default based on an applicant's financial profile, employment information, credit history, and loan characteristics.

The project combines predictive modelling with explainable AI to improve transparency and interpretability in credit risk analysis.

## Key Features

- Credit risk prediction using XGBoost.
- Loan default probability estimation.
- High-risk and low-risk classification.
- Optimized classification threshold.
- Model interpretability using SHAP.
- Interactive web-based user interface.
- REST API development using FastAPI.
- Input validation using Pydantic.
- Cloud deployment on Render.

## Machine Learning Methodology

The project covers the following stages of the machine learning pipeline:

1. Exploratory Data Analysis (EDA).
2. Data preprocessing.
3. Feature preparation.
4. XGBoost classification.
5. Model evaluation.
6. Classification threshold optimization.
7. Model interpretation using SHAP.
8. Model serialization using Joblib.
9. API development and cloud deployment.

## Input Features

| Feature | Description |
|---|---|
| Person Age | Applicant's age |
| Person Income | Annual income |
| Home Ownership | Housing ownership status |
| Employment Length | Years of employment |
| Loan Intent | Purpose of the loan |
| Loan Grade | Assigned loan grade |
| Loan Amount | Requested loan amount |
| Interest Rate | Loan interest rate |
| Loan Percent Income | Loan-to-income ratio |
| Previous Default | Previous default history |
| Credit History Length | Length of credit history |

## Prediction Output

The application provides:

- Estimated probability of loan default.
- Predicted credit risk classification.
- Classification decision threshold.
- Final risk assessment: **High Risk** or **Low Risk**.

## Explainable AI (SHAP)

SHAP (SHapley Additive exPlanations) is used in the model analysis to investigate how individual features contribute to credit risk predictions.

This approach supports:

- Model transparency.
- Feature importance analysis.
- Interpretation of individual predictions.
- Understanding the factors influencing credit risk.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python 3.12 |
| Machine Learning | XGBoost, Scikit-learn |
| Explainable AI | SHAP |
| Data Processing | Pandas, NumPy |
| Backend | FastAPI, Pydantic |
| Frontend | HTML, CSS, JavaScript |
| Model Serialization | Joblib |
| API Server | Uvicorn |
| Cloud Deployment | Render |
| Version Control | Git, GitHub |

## Application Architecture

User Interface → FastAPI REST API → Trained XGBoost Model → Probability Estimation → Threshold-Based Risk Classification → Prediction Results

Both the frontend and backend are served through a single FastAPI application.

## Project Structure

- `Credit_Risk_Assesment_using_SHAP.ipynb` — Model development and analysis.
- `credit_risk_dataset.csv` — Credit risk dataset.
- `credit_risk_model.pkl` — Trained machine learning model.
- `best_threshold.pkl` — Classification threshold.
- `main.py` — FastAPI backend.
- `static/index.html` — Frontend interface.
- `static/style.css` — User interface styling.
- `static/script.js` — Frontend functionality.
- `requirements.txt` — Project dependencies.
- `render.yaml` — Deployment configuration.

## Installation and Local Usage

Clone the repository:

`git clone https://github.com/Samra771/Credit-Risk-Assesment-using-SHAP.git`

Navigate to the project directory:

`cd Credit-Risk-Assesment-using-SHAP`

Create a virtual environment using Python 3.12:

`python3.12 -m venv .venv`

Activate the environment:

`source .venv/bin/activate`

Install the dependencies:

`pip install -r requirements.txt`

Run the application:

`python -m uvicorn main:app --reload`

Open the application:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

## Business Applications

This project demonstrates potential machine learning applications in:

- Banking and financial services.
- Credit risk analytics.
- Loan application screening.
- Default risk estimation.
- Explainable AI in financial decision support.

## Future Improvements

- Integrate interactive SHAP explanations into the web application.
- Implement model monitoring and data drift detection.
- Add automated testing and CI/CD pipelines.
- Evaluate model fairness across applicant groups.
- Introduce batch prediction functionality.

## Disclaimer

This application is developed for educational, research, and portfolio demonstration purposes. It is not intended to serve as an automated system for real-world lending or credit approval decisions.

## Author

**Samra Sana**

Machine Learning Researcher | Data Science | Applied Mathematics | Explainable AI

**[LinkedIn](https://www.linkedin.com/in/samra-sana-31aa10255)** | **[GitHub](https://github.com/Samra771)**