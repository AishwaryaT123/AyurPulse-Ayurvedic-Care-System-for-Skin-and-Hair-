def get_hair_questions():
    return {
        "unified_form": [
            # Standard Dosha Questions (from base Ayurvedic system)
            {
                "section": "1. Body Frame (Dosha Assessment)",
                "id": "body_frame",
                "type": "select",
                "options": [
                    {"value": "small_thin", "text": "Small/Thin"},
                    {"value": "medium_build", "text": "Medium Build"},
                    {"value": "large_stout", "text": "Large/Stout"}
                ]
            },
            # Custom Hair Variables
            {
                "section": "2. Hair Profile",
                "id": "hair_type",
                "type": "select",
                "options": [
                    {"value": "dry_frizzy", "text": "Dry & Frizzy"},
                    {"value": "oily_thin", "text": "Oily & Thinning"},
                    {"value": "thick_greasy", "text": "Thick & Greasy"}
                ]
            },
            {
                "section": "3. Scalp Health",
                "id": "scalp_issue",
                "type": "select",
                "options": [
                    {"value": "flaky_white", "text": "Dry White Flakes"},
                    {"value": "yellow_crust", "text": "Yellow Oily Crusts"},
                    {"value": "normal_scalp", "text": "Normal"}
                ]
            },
            {
                "section": "4. Environmental & Age Factors",
                "id": "season",
                "type": "select",
                "options": [
                    {"value": "summer", "text": "Summer"},
                    {"value": "winter", "text": "Winter"},
                    {"value": "monsoon", "text": "Monsoon"}
                ]
            },
            {
                "section": "4. Environmental & Age Factors",
                "id": "age",
                "type": "select",
                "options": [
                    {"value": "10-20", "text": "10-20 Years"},
                    {"value": "21-30", "text": "21-30 Years"},
                    {"value": "31-50", "text": "31-50 Years"},
                    {"value": "50+", "text": "50+ Years"}
                ]
            },
            {
                "section": "5. Lifestyle",
                "id": "lifestyle",
                "type": "select",
                "options": [
                    {"value": "high_stress", "text": "High Stress"},
                    {"value": "active", "text": "Physically Active"},
                    {"value": "sedentary", "text": "Sedentary"}
                ]
            }
        ]
    }
