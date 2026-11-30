-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 05: KIDNEY AND URINARY SYSTEM
-- =====================================================
-- Educational draft records.
-- Qualified healthcare professional review required.
-- All records remain unpublished.
-- =====================================================


-- =====================================================
-- 1. CHRONIC KIDNEY DISEASE
-- =====================================================

INSERT INTO public.medical_knowledge (
  title, slug, category, body_system,
  summary, description, causes, risk_factors,
  symptoms, warning_signs, prevention,
  treatment_information, medication_information,
  possible_complications, severity_level,
  urgency_level, evidence_level, references,
  review_status, published
)
VALUES (
  'Chronic Kidney Disease',
  'chronic-kidney-disease',
  'disease',
  'kidney',

  'Chronic kidney disease is a long-term condition in which the kidneys gradually lose their ability to filter waste and excess fluid from the blood.',

  'The kidneys help regulate fluid balance, electrolytes, blood pressure and red blood cell production. Chronic kidney disease involves abnormalities of kidney structure or function lasting at least three months. It is assessed using tests such as estimated glomerular filtration rate and urine albumin measurements.',

  ARRAY[
    'Diabetes-related kidney damage',
    'Long-standing high blood pressure',
    'Glomerular diseases',
    'Inherited kidney conditions',
    'Recurrent kidney infections',
    'Urinary tract obstruction'
  ],

  ARRAY[
    'Diabetes',
    'Hypertension',
    'Family history of kidney disease',
    'Cardiovascular disease',
    'Obesity',
    'Older age',
    'Previous acute kidney injury',
    'Certain inherited conditions'
  ],

  ARRAY[
    'May have no symptoms in early stages',
    'Swelling of the feet or ankles',
    'Fatigue',
    'Changes in urination',
    'Poor appetite',
    'Nausea',
    'Muscle cramps',
    'Difficulty concentrating'
  ],

  ARRAY[
    'Severe difficulty breathing',
    'Chest pain',
    'Confusion or reduced consciousness',
    'Very little or no urine',
    'Rapidly increasing body swelling',
    'Persistent vomiting with severe weakness'
  ],

  ARRAY[
    'Control blood pressure',
    'Manage diabetes',
    'Avoid smoking',
    'Maintain a healthy weight',
    'Follow an appropriate diet',
    'Attend recommended kidney screening',
    'Avoid unnecessary use of potentially kidney-harming medicines',
    'Follow treatment for existing kidney conditions'
  ],

  'Treatment depends on the cause and stage of kidney disease. Management may include controlling blood pressure and diabetes, monitoring kidney function, managing complications and adjusting diet. Advanced disease may require dialysis or kidney transplantation. Care should be individualized by qualified healthcare professionals.',

  'Medicines may include selected blood pressure treatments, medicines that reduce kidney and cardiovascular risks, and treatments for complications such as anaemia. Drug choice and dosage may need adjustment according to kidney function. Patients should not independently start or stop prescribed medicines.',

  ARRAY[
    'Kidney failure',
    'Cardiovascular disease',
    'Anaemia',
    'Bone and mineral disorders',
    'Fluid overload',
    'Electrolyte imbalance',
    'High blood potassium'
  ],

  'high',
  'soon',
  'high',

  '[
    {
      "organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
      "title": "Chronic Kidney Disease",
      "url": "https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd",
      "type": "official_medical_guidance"
    },
    {
      "organization": "National Kidney Foundation",
      "title": "Chronic Kidney Disease",
      "url": "https://www.kidney.org/kidney-topics/chronic-kidney-disease-ckd",
      "type": "specialist_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 2. KIDNEY STONES
-- =====================================================

INSERT INTO public.medical_knowledge (
  title, slug, category, body_system,
  summary, description, causes, risk_factors,
  symptoms, warning_signs, prevention,
  treatment_information, medication_information,
  possible_complications, severity_level,
  urgency_level, evidence_level, references,
  review_status, published
)
VALUES (
  'Kidney Stones',
  'kidney-stones',
  'disease',
  'kidney',

  'Kidney stones are hard deposits of minerals and salts that form inside the kidneys and may cause severe pain when moving through the urinary tract.',

  'Kidney stones develop when substances in urine become concentrated and form crystals. Stones vary in size and composition. Some pass naturally, while others require medical treatment or procedures. The type of stone is important when planning prevention.',

  ARRAY[
    'High concentration of stone-forming substances in urine',
    'Insufficient fluid intake',
    'Certain metabolic conditions',
    'Urinary infections associated with particular stone types',
    'Inherited disorders affecting mineral metabolism'
  ],

  ARRAY[
    'Previous kidney stones',
    'Family history of kidney stones',
    'Dehydration',
    'High salt intake',
    'Certain dietary patterns',
    'Obesity',
    'Gout',
    'Some intestinal diseases',
    'Certain medicines and supplements'
  ],

  ARRAY[
    'Severe pain in the side or back',
    'Pain that may spread towards the lower abdomen or groin',
    'Blood in urine',
    'Pain during urination',
    'Nausea',
    'Vomiting',
    'Frequent urge to urinate'
  ],

  ARRAY[
    'Severe pain with fever or chills',
    'Difficulty or inability to pass urine',
    'Persistent vomiting',
    'Severe weakness',
    'Signs of urinary infection with suspected obstruction',
    'Reduced urine output'
  ],

  ARRAY[
    'Maintain adequate fluid intake unless medically restricted',
    'Reduce excessive salt consumption',
    'Follow dietary advice based on stone composition',
    'Maintain a healthy body weight',
    'Attend follow-up testing after a kidney stone',
    'Follow individualized prevention advice'
  ],

  'Diagnosis may involve urine tests, blood tests and imaging. Small stones may pass without procedures, but larger or obstructing stones may require specialist treatment. Options include shock-wave lithotripsy, ureteroscopy or other procedures. Treatment depends on stone size, location, symptoms and kidney function.',

  'Pain-relieving medicines may be prescribed after assessment. Some patients may receive medicines that help selected stones pass. Other medicines may reduce recurrence depending on stone composition and metabolic findings. Patients with kidney disease, pregnancy or other medical conditions require particular care when choosing medicines.',

  ARRAY[
    'Urinary tract obstruction',
    'Kidney infection',
    'Hydronephrosis',
    'Kidney damage',
    'Sepsis when infection occurs behind an obstruction',
    'Recurrent stone formation'
  ],

  'moderate',
  'urgent',
  'high',

  '[
    {
      "organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
      "title": "Kidney Stones",
      "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones",
      "type": "official_medical_guidance"
    },
    {
      "organization": "NHS",
      "title": "Kidney Stones",
      "url": "https://www.nhs.uk/conditions/kidney-stones/",
      "type": "clinical_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 3. URINARY TRACT INFECTION
-- =====================================================

INSERT INTO public.medical_knowledge (
  title, slug, category, body_system,
  summary, description, causes, risk_factors,
  symptoms, warning_signs, prevention,
  treatment_information, medication_information,
  possible_complications, severity_level,
  urgency_level, evidence_level, references,
  review_status, published
)
VALUES (
  'Urinary Tract Infection (UTI)',
  'urinary-tract-infection',
  'disease',
  'urinary',

  'A urinary tract infection is an infection affecting part of the urinary system, including the bladder, urethra or kidneys.',

  'Most urinary tract infections are caused by bacteria entering the urinary tract. Bladder infection is commonly called cystitis, while infection involving the kidneys is called pyelonephritis. Symptoms and treatment depend on the location and severity of infection.',

  ARRAY[
    'Bacteria entering the urinary tract',
    'Escherichia coli is a common cause',
    'Other bacteria can also cause infection',
    'Urinary obstruction or incomplete bladder emptying may contribute'
  ],

  ARRAY[
    'Female urinary anatomy',
    'Previous urinary tract infections',
    'Sexual activity',
    'Pregnancy',
    'Urinary stones',
    'Urinary catheter use',
    'Diabetes',
    'Urinary tract abnormalities',
    'Older age and bladder-emptying difficulties'
  ],

  ARRAY[
    'Pain or burning during urination',
    'Frequent urination',
    'Urgent need to urinate',
    'Lower abdominal discomfort',
    'Cloudy urine',
    'Blood in urine',
    'Strong-smelling urine'
  ],

  ARRAY[
    'Fever with chills',
    'Pain in the side or back',
    'Nausea or vomiting',
    'Confusion in an older or seriously ill person',
    'Severe weakness',
    'Signs of sepsis',
    'Symptoms during pregnancy requiring prompt assessment'
  ],

  ARRAY[
    'Drink adequate fluids when medically appropriate',
    'Maintain good personal hygiene',
    'Avoid delaying urination for long periods',
    'Seek assessment for recurrent infections',
    'Follow catheter-care instructions where applicable',
    'Manage diabetes appropriately'
  ],

  'Diagnosis may involve clinical assessment and urine testing. Treatment depends on the infection location, patient characteristics and likely bacteria. Some uncomplicated bladder infections may be treated with prescribed antibiotics. Kidney infection, pregnancy, recurrent infection or severe illness requires more careful assessment. Urinary obstruction may need additional treatment.',

  'Antibiotics are selected according to local guidelines, allergies, pregnancy status, kidney function and urine culture results when available. Not every urinary symptom is caused by bacterial infection. Patients should not use leftover antibiotics or share medicines with others.',

  ARRAY[
    'Kidney infection',
    'Recurrent infections',
    'Kidney scarring in selected severe cases',
    'Sepsis',
    'Pregnancy-related complications',
    'Kidney damage in severe or complicated infections'
  ],

  'moderate',
  'soon',
  'high',

  '[
    {
      "organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
      "title": "Urinary Tract Infection in Adults",
      "url": "https://www.niddk.nih.gov/health-information/urologic-diseases/bladder-infection-uti-in-adults",
      "type": "official_medical_guidance"
    },
    {
      "organization": "NHS",
      "title": "Urinary Tract Infections",
      "url": "https://www.nhs.uk/conditions/urinary-tract-infections-utis/",
      "type": "clinical_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- END OF BATCH 05
-- =====================================================
--
-- Three kidney and urinary disease records created.
-- All records remain drafts and unpublished.
-- =====================================================
