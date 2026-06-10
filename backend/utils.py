def generate_intelligence(detections, class_names):
    issues = []
    has_cavity = False
    has_crack = False
    has_caries = False

    for det in detections:
        cls_idx = det.get("class", 0)
        cls_name = class_names.get(cls_idx, "Unknown")
        det["class_name"] = cls_name
        
        # Using string matching just in case names are slightly different (e.g. 'caries' vs 'Caries')
        name_lower = cls_name.lower()
        if name_lower != "tooth":
            issues.append(det)
            if "cavity" in name_lower: has_cavity = True
            if "crack" in name_lower: has_crack = True
            if "caries" in name_lower: has_caries = True

    # Severity logic
    if has_cavity or has_crack:
        severity = "High"
    elif has_caries:
        severity = "Medium"
    else:
        severity = "Low"

    # Diagnosis Summary
    if severity == "Low":
        diagnosis = "No major issues detected. Teeth appear generally healthy."
        explanation = "Our AI analysis did not detect any obvious signs of caries, cavities, or cracks in the provided image."
        advice = [
            "Continue brushing twice a day with fluoride toothpaste.",
            "Floss daily to remove plaque from between teeth.",
            "Maintain your regular 6-month dental checkups."
        ]
    else:
        detected_names = list(set([det["class_name"] for det in issues]))
        diagnosis = f"Detected potential issues: {', '.join(detected_names)}."
        
        explanation_parts = []
        if has_caries:
            explanation_parts.append("Signs of early decay (caries) were found, which can progress if left untreated.")
        if has_cavity:
            explanation_parts.append("One or more cavities were identified. These are structural damage to the teeth requiring professional filling.")
        if has_crack:
            explanation_parts.append("A crack or fracture in the tooth structure was detected, which could cause pain and require immediate attention.")
            
        if not explanation_parts:
            explanation_parts.append(f"Detected anomalies: {', '.join(detected_names)}.")
            
        explanation = " ".join(explanation_parts)
        
        advice = [
            "Schedule a visit with your dentist as soon as possible for a professional evaluation.",
            "Avoid extremely hot, cold, or hard foods if you are experiencing sensitivity.",
            "Maintain gentle but thorough oral hygiene around the affected areas."
        ]

    return {
        "severity": severity,
        "diagnosis": diagnosis,
        "explanation": explanation,
        "advice": advice
    }
