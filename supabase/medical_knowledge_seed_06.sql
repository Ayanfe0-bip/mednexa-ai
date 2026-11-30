-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 06: LIVER AND PANCREATIC DISEASES
-- =====================================================
-- Educational draft content.
-- Qualified medical review required.
-- All records remain unpublished.
-- =====================================================


-- =====================================================
-- 1. HEPATITIS B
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
  'Hepatitis B',
  'hepatitis-b',
  'disease',
  'liver',

  'Hepatitis B is a viral infection that affects the liver. It can cause acute illness and, in some people, long-term liver disease.',

  'Hepatitis B is caused by the hepatitis B virus (HBV). Infection may be short-term or chronic. Chronic infection can cause progressive liver damage. The virus spreads through infected blood and certain body fluids, including during childbirth, sexual contact and sharing contaminated needles or sharp instruments.',

  ARRAY[
    'Infection with the hepatitis B virus',
    'Transmission from an infected mother to her baby',
    'Exposure to infected blood',
    'Sexual transmission',
    'Sharing contaminated needles or sharp instruments'
  ],

  ARRAY[
    'Unvaccinated status',
    'Birth to a mother with hepatitis B',
    'Unprotected sexual exposure',
    'Sharing needles',
    'Unsafe injections',
    'Unsterilized tattooing or piercing equipment',
    'Occupational exposure to infected blood'
  ],

  ARRAY[
    'May cause no symptoms',
    'Fatigue',
    'Nausea',
    'Abdominal discomfort',
    'Dark urine',
    'Jaundice',
    'Joint pain',
    'Loss of appetite'
  ],

  ARRAY[
    'Yellowing of the skin or eyes',
    'Severe abdominal swelling',
    'Confusion or unusual drowsiness',
    'Vomiting blood',
    'Black tarry stools',
    'Severe weakness'
  ],

  ARRAY[
    'Hepatitis B vaccination',
    'Safe injection practices',
    'Screening during pregnancy',
    'Appropriate testing of blood donations',
    'Avoid sharing needles or sharp instruments',
    'Use barrier protection during sexual activity when appropriate',
    'Ensure medical and dental instruments are properly sterilized'
  ],

  'Diagnosis involves blood tests for hepatitis B markers and, where appropriate, viral DNA testing and liver assessment. Many acute infections require supportive care. Chronic hepatitis B may require regular monitoring and antiviral treatment depending on liver disease, viral activity and individual risk.',

  'Antiviral medicines such as tenofovir or entecavir may be prescribed for selected patients with chronic hepatitis B. Treatment decisions require specialist assessment. Patients should not stop antiviral treatment without medical supervision.',

  ARRAY[
    'Chronic hepatitis',
    'Liver fibrosis',
    'Liver cirrhosis',
    'Liver failure',
    'Hepatocellular carcinoma'
  ],

  'high',
  'soon',
  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Hepatitis B Fact Sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-b",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 2. HEPATITIS C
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
  'Hepatitis C',
  'hepatitis-c',
  'disease',
  'liver',

  'Hepatitis C is a viral infection that affects the liver and can become chronic. Modern antiviral treatment can cure most infections.',

  'Hepatitis C is caused by the hepatitis C virus (HCV). It is mainly transmitted through exposure to infected blood. Many people have no symptoms for years. Without treatment, chronic infection may cause liver scarring, cirrhosis and liver cancer.',

  ARRAY[
    'Infection with the hepatitis C virus',
    'Exposure to infected blood',
    'Sharing contaminated needles',
    'Unsafe medical injections or procedures',
    'Use of inadequately sterilized instruments'
  ],

  ARRAY[
    'History of injecting drug use',
    'Unscreened blood transfusion in settings where screening was inadequate',
    'Unsafe medical procedures',
    'Occupational blood exposure',
    'Birth to a mother with hepatitis C'
  ],

  ARRAY[
    'Often no symptoms',
    'Fatigue',
    'Nausea',
    'Reduced appetite',
    'Abdominal discomfort',
    'Joint pain',
    'Dark urine',
    'Jaundice'
  ],

  ARRAY[
    'Yellowing of the eyes or skin',
    'Severe abdominal swelling',
    'Confusion',
    'Vomiting blood',
    'Black stools',
    'Severe unexplained weakness'
  ],

  ARRAY[
    'Use sterile medical equipment',
    'Avoid sharing needles',
    'Ensure blood donations are screened',
    'Use properly sterilized tattooing and piercing equipment',
    'Follow infection prevention procedures',
    'Seek testing when exposed to possible infection'
  ],

  'Diagnosis begins with an HCV antibody test. A positive antibody result generally requires an HCV RNA test to determine whether active infection is present. Direct-acting antiviral medicines can cure most people. Liver assessment and follow-up are important, especially where cirrhosis is present.',

  'Direct-acting antiviral combinations are used to treat hepatitis C. Selection depends on clinical history, liver condition, kidney function, previous treatment and potential drug interactions. Treatment should be prescribed and monitored by a qualified healthcare professional.',

  ARRAY[
    'Chronic liver inflammation',
    'Liver fibrosis',
    'Liver cirrhosis',
    'Liver failure',
    'Liver cancer'
  ],

  'high',
  'soon',
  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Hepatitis C Fact Sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hepatitis-c",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 3. LIVER CIRRHOSIS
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
  'Liver Cirrhosis',
  'liver-cirrhosis',
  'disease',
  'liver',

  'Liver cirrhosis is advanced scarring of the liver caused by long-term damage. It can interfere with the liver functions needed to maintain health.',

  'Cirrhosis develops when repeated liver injury causes scar tissue to replace healthy liver tissue. This can obstruct blood flow through the liver and reduce its ability to perform essential functions. Causes include chronic viral hepatitis, alcohol-associated liver disease and metabolic dysfunction-associated steatotic liver disease.',

  ARRAY[
    'Chronic hepatitis B',
    'Chronic hepatitis C',
    'Alcohol-associated liver disease',
    'Metabolic dysfunction-associated steatotic liver disease',
    'Autoimmune liver disease',
    'Certain inherited liver conditions'
  ],

  ARRAY[
    'Chronic viral hepatitis',
    'Long-term harmful alcohol consumption',
    'Obesity and metabolic disease',
    'Diabetes',
    'Certain inherited conditions',
    'Long-standing liver inflammation'
  ],

  ARRAY[
    'May have no symptoms in early stages',
    'Fatigue',
    'Reduced appetite',
    'Nausea',
    'Unexplained weight loss',
    'Swelling of the abdomen or legs',
    'Itching',
    'Jaundice'
  ],

  ARRAY[
    'Vomiting blood',
    'Black tarry stools',
    'Confusion or unusual behaviour',
    'Severe abdominal swelling',
    'Fever with abdominal pain',
    'Severe jaundice',
    'Reduced consciousness'
  ],

  ARRAY[
    'Prevent hepatitis B through vaccination',
    'Reduce alcohol-related liver injury',
    'Manage body weight and diabetes',
    'Seek testing and treatment for viral hepatitis',
    'Avoid unnecessary medicines and harmful substances',
    'Attend regular monitoring when liver disease is present'
  ],

  'Treatment focuses on managing the underlying cause, preventing further liver damage and treating complications. Patients may need specialist monitoring, screening for liver cancer, management of fluid accumulation and nutritional support. Liver transplantation may be considered in advanced disease.',

  'Medicines depend on the cause and complications. Antiviral treatment may be used for hepatitis-related disease. Other medicines may manage fluid retention, portal hypertension or complications. Some medicines require dose adjustment or avoidance in liver disease. Treatment must be supervised by a specialist.',

  ARRAY[
    'Portal hypertension',
    'Ascites',
    'Variceal bleeding',
    'Hepatic encephalopathy',
    'Liver failure',
    'Kidney complications',
    'Liver cancer'
  ],

  'critical',
  'urgent',
  'high',

  '[
    {
      "organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
      "title": "Cirrhosis",
      "url": "https://www.niddk.nih.gov/health-information/liver-disease/cirrhosis",
      "type": "official_medical_guidance"
    },
    {
      "organization": "World Health Organization",
      "title": "Liver Health",
      "url": "https://www.who.int/health-topics/hepatitis",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 4. ACUTE PANCREATITIS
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
  'Acute Pancreatitis',
  'acute-pancreatitis',
  'disease',
  'digestive',

  'Acute pancreatitis is sudden inflammation of the pancreas. It can cause severe abdominal pain and may require hospital treatment.',

  'The pancreas produces digestive enzymes and hormones including insulin. Acute pancreatitis occurs when inflammation develops suddenly. Gallstones and alcohol exposure are common causes, although other medical conditions and medicines can also contribute. Severity ranges from mild illness to life-threatening complications.',

  ARRAY[
    'Gallstones',
    'Alcohol-associated pancreatic injury',
    'Very high blood triglycerides',
    'Certain medicines',
    'Some infections',
    'Abdominal injury',
    'Inherited or anatomical conditions'
  ],

  ARRAY[
    'Gallstones',
    'Heavy alcohol consumption',
    'High blood triglycerides',
    'Previous pancreatitis',
    'Certain medicines',
    'Family history of pancreatic disease'
  ],

  ARRAY[
    'Severe upper abdominal pain',
    'Pain spreading towards the back',
    'Nausea',
    'Vomiting',
    'Abdominal tenderness',
    'Fever',
    'Rapid heartbeat'
  ],

  ARRAY[
    'Severe persistent abdominal pain',
    'Difficulty breathing',
    'Fainting or collapse',
    'Persistent vomiting',
    'Confusion',
    'High fever',
    'Signs of shock'
  ],

  ARRAY[
    'Manage gallstone disease',
    'Avoid harmful alcohol consumption',
    'Manage high triglyceride levels',
    'Follow medical advice for medicines associated with pancreatitis',
    'Attend follow-up care after an episode'
  ],

  'Suspected acute pancreatitis requires urgent medical assessment and usually hospital care. Diagnosis may involve blood tests and imaging. Treatment commonly includes carefully managed intravenous fluids, pain control, nutritional support and treatment of the underlying cause. Severe cases may require intensive care.',

  'Pain-relieving medicines and other treatments are selected according to the patient’s condition. Antibiotics are not routinely recommended for uncomplicated acute pancreatitis and are reserved for specific indications. Gallstone-related disease may require an endoscopic procedure or gallbladder surgery. Treatment must be clinician-directed.',

  ARRAY[
    'Pancreatic necrosis',
    'Infected pancreatic collections',
    'Acute kidney injury',
    'Respiratory failure',
    'Shock',
    'Persistent pancreatic dysfunction',
    'Death in severe cases'
  ],

  'critical',
  'emergency',
  'high',

  '[
    {
      "organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
      "title": "Pancreatitis",
      "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/pancreatitis",
      "type": "official_medical_guidance"
    },
    {
      "organization": "NHS",
      "title": "Acute Pancreatitis",
      "url": "https://www.nhs.uk/conditions/acute-pancreatitis/",
      "type": "clinical_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- END OF BATCH 06
-- =====================================================
--
-- Four liver and pancreatic disease records created.
-- All records remain drafts and unpublished.
-- =====================================================
