# 🏠 Smart Home Automation & HVAC Monitoring Dashboard

A web-based Smart Home Automation Dashboard developed using HTML, CSS, and JavaScript that simulates environmental sensors and demonstrates rule-based automation for home appliances and HVAC systems.

## 📌 Project Overview

Modern smart homes rely on automated monitoring and control systems to improve comfort, security, and energy efficiency. This project simulates a smart home environment where virtual sensors continuously monitor environmental conditions and automatically control connected devices based on predefined automation rules.

The dashboard provides real-time visualization of sensor data and appliance status, helping users understand the fundamentals of home automation and HVAC control systems.

---

## ✨ Features

### 🌡 Temperature Monitoring
- Simulates real-time temperature data
- Automatically controls fan operation based on temperature thresholds

### 💧 Humidity Monitoring
- Generates dynamic humidity values
- Supports HVAC automation logic

### 🚶 Motion Detection
- Simulates PIR sensor functionality
- Detects motion events and triggers automated actions

### 💡 Smart Lighting
- Manual ON/OFF control
- Automatic activation when motion is detected
- Auto-reset after a predefined timeout

### 🌀 Fan Automation
- Automatically turns ON when temperature exceeds 30°C
- Turns OFF when temperature returns to normal levels

### ❄ HVAC (AC) Automation
- Automatically turns ON when:
  
  Temperature > 30°C
  
  AND
  
  Humidity > 70%

- Turns OFF when environmental conditions normalize

### 📊 Real-Time Status Dashboard
- Color-coded device indicators
- Responsive user interface
- Live status updates

---

## ⚙ Automation Rules

### Rule 1 – Fan Control

```text
IF Temperature > 30°C
THEN Fan ON
ELSE Fan OFF
```

### Rule 2 – Motion-Based Lighting

```text
IF Motion Detected
THEN Light ON

WAIT 5 Seconds

THEN Light OFF
```

### Rule 3 – HVAC Control

```text
IF Temperature > 30°C
AND Humidity > 70%

THEN AC ON
ELSE AC OFF
```

---

## 🏗 System Architecture

```text
Temperature Sensor
        │
Humidity Sensor
        │
Motion Sensor
        │
        ▼
  Automation Engine
        │
 ┌──────┼──────┐
 ▼      ▼      ▼
Fan    Light   AC
        │
        ▼
 Dashboard UI
```

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Event Handling
- Timer Functions (`setInterval`, `setTimeout`)
- Rule-Based Automation Logic

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience with:

- Smart Home Automation Concepts
- HVAC Control Logic
- Sensor Data Simulation
- Event-Driven Programming
- Frontend Dashboard Development
- Automation Workflow Design

---

## 🚀 Future Enhancements

- MQTT Integration
- ESP32 Connectivity
- Real Sensor Support
- Activity Logging System
- Database Integration
- Mobile-Friendly Dashboard
- Cloud-Based Monitoring

---

## 📷 Screenshots

### Dashboard Interface

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/0e5a874f-e15f-4de1-9640-d9289c0c798f" />


### Motion Detection Event

<img width="1920" height="1200" alt="image" src="https://github.com/user-attachments/assets/3235d132-7a7a-46f5-97b4-7a982585c672" />


### HVAC Automation Active

<img width="1917" height="1128" alt="image" src="https://github.com/user-attachments/assets/139fc43a-3d2f-4469-9a15-afe771bd0e43" />


---

## 👨‍💻 About

Developed as a learning project to explore smart home automation, HVAC control logic, and real-time dashboard development using web technologies.
