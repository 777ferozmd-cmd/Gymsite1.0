# PROJECT: High-Converting Gym Website

## 🎯 Objective
Build a modern, premium, conversion-focused gym website that turns visitors into paying members.

This is NOT a static brochure website.  
This is a **sales-driven website** focused on:
- Attracting users
- Building trust
- Showcasing results
- Driving action (join / contact / free trial)

---

## 🧠 Core Principles (STRICT)

1. DO NOT hardcode any content (text, images, names, pricing)
2. ALL content must be dynamically sourced from a central data file (e.g., data.json)
3. The design system and layout must be reusable and component-based
4. Code must be clean, modular, and scalable
5. Prioritize conversion-focused UI/UX over decorative design

---

## 📁 Project Structure

/src
  /components
    Hero.jsx
    Programs.jsx
    Trainers.jsx
    Transformations.jsx
    Pricing.jsx
    CTA.jsx
    Testimonials.jsx
    Navbar.jsx
    Footer.jsx

  /pages
    Home.jsx
    Programs.jsx
    About.jsx
    Results.jsx
    Pricing.jsx
    Contact.jsx

  /data
    data.json

  /assets
    /images

---

## 📊 Data Source (CRITICAL)

All content must come from `/data/data.json`.

Example structure:

```json
{
  "gym": {
    "name": "Gym Name",
    "tagline": "Transform Your Body in 90 Days",
    "description": "Short high-impact description"
  },
  "hero": {
    "heading": "",
    "subheading": "",
    "cta_text": "",
    "cta_link": "",
    "image": ""
  },
  "programs": [
    {
      "title": "",
      "description": "",
      "target_audience": "",
      "duration": "",
      "image": ""
    }
  ],
  "trainers": [
    {
      "name": "",
      "image": "",
      "specialization": "",
      "experience": ""
    }
  ],
  "transformations": [
    {
      "before_image": "",
      "after_image": "",
      "result": "",
      "duration": ""
    }
  ],
  "testimonials": [
    {
      "name": "",
      "text": "",
      "rating": 5
    }
  ],
  "pricing": [
    {
      "plan": "",
      "price": "",
      "features": []
    }
  ],
  "contact": {
    "phone": "",
    "whatsapp": "",
    "email": "",
    "location": ""
  }
}