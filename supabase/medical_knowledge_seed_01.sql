-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 01: CARDIOVASCULAR HEALTH
-- =====================================================
--
-- IMPORTANT:
-- These are educational draft records.
-- They must be reviewed by qualified healthcare
-- professionals before publication.
--
-- All records are deliberately unpublished.
-- =====================================================


-- =====================================================
-- 1. HYPERTENSION
-- =====================================================

INSERT INTO public.medical_knowledge (
  title,
  slug,
  category,
  body_system,
  summary,
  description,
  causes,
  risk_factors,
  symptoms,
  warning_signs,
  prevention,
  treatment_information,
  medication_information,
  possible_complications,
  severity_level,
  urgency_level,
  evidence_level,
  references,
  review_status,
  published
)
VALUES (
  'Hypertension (High Blood Pressure)',

  'hypertension-high-blood-pressure',

  'disease',

  'cardiovascular',

  'Hypertension is a condition in which blood pressure remains higher than normal. It often develops without noticeable symptoms and can damage the heart, brain, kidneys and blood vessels.',

  'Blood pressure measures the force of circulating blood against the walls of arteries. Hypertension occurs when this pressure is persistently elevated. The World Health Organization defines hypertension in adults as blood pressure of 140/90 mmHg or higher. Diagnosis generally requires elevated measurements on different days using an appropriate measurement technique.',

  ARRAY[
    'A combination of genetic and environmental factors',
    'Changes affecting blood vessel function',
    'Certain kidney conditions',
    'Hormonal disorders',
    'Some medicines and substances'
  ],

  ARRAY[
    'Family history of hypertension',
    'Increasing age',
    'Excessive dietary salt',
    'Physical inactivity',
    'Overweight or obesity',
    'Diabetes',
    'Chronic kidney disease',
    'Tobacco use',
    'Unhealthy dietary patterns'
  ],

  ARRAY[
    'Often no noticeable symptoms',
    'Some people with very high blood pressure may experience headaches',
    'Blurred vision',
    'Dizziness',
    'Chest discomfort'
  ],

  ARRAY[
    'Very high blood pressure with chest pain',
    'Difficulty breathing',
    'Severe headache',
    'Sudden vision changes',
    'Confusion',
    'Sudden weakness or difficulty speaking'
  ],

  ARRAY[
    'Reduce excessive dietary salt',
    'Eat a balanced diet rich in vegetables and fruits',
    'Engage in regular physical activity',
    'Maintain a healthy body weight',
    'Avoid tobacco',
    'Monitor blood pressure regularly',
    'Attend routine medical appointments',
    'Manage diabetes and kidney disease'
  ],

  'Management depends on blood pressure readings, cardiovascular risk and other medical conditions. Lifestyle changes are important. A qualified healthcare professional may recommend medication and regular monitoring. Treatment should be individualized.',

  'Medication classes used by clinicians include ACE inhibitors, angiotensin receptor blockers, calcium channel blockers and diuretics. Selection depends on the patient, pregnancy status, kidney function, other illnesses and possible interactions. Patients should not start, stop or change blood pressure medication without professional guidance.',

  ARRAY[
    'Heart attack',
    'Stroke',
    'Heart failure',
    'Kidney damage',
    'Damage to blood vessels',
    'Vision complications'
  ],

  'high',

  'soon',

  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Hypertension Fact Sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/hypertension",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',

  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 2. STROKE
-- =====================================================

INSERT INTO public.medical_knowledge (
  title,
  slug,
  category,
  body_system,
  summary,
  description,
  causes,
  risk_factors,
  symptoms,
  warning_signs,
  prevention,
  treatment_information,
  medication_information,
  possible_complications,
  severity_level,
  urgency_level,
  evidence_level,
  references,
  review_status,
  published
)
VALUES (
  'Stroke',

  'stroke',

  'disease',

  'cardiovascular',

  'A stroke occurs when blood supply to part of the brain is interrupted or when a blood vessel in the brain ruptures. It is a medical emergency requiring immediate treatment.',

  'Stroke damages brain cells when they do not receive adequate oxygen and nutrients. The major types include ischaemic stroke, caused by a blocked blood vessel, and haemorrhagic stroke, caused by bleeding in or around the brain. A transient ischaemic attack produces temporary stroke-like symptoms and also requires urgent medical assessment.',

  ARRAY[
    'Blood clot blocking an artery supplying the brain',
    'Rupture of a blood vessel in the brain',
    'Disease affecting blood vessels',
    'Some heart conditions that allow blood clots to form'
  ],

  ARRAY[
    'High blood pressure',
    'Diabetes',
    'High blood cholesterol',
    'Smoking and tobacco exposure',
    'Physical inactivity',
    'Obesity',
    'Atrial fibrillation',
    'Previous stroke or transient ischaemic attack',
    'Chronic kidney disease'
  ],

  ARRAY[
    'Sudden weakness of the face, arm or leg',
    'Sudden facial drooping',
    'Sudden difficulty speaking',
    'Sudden confusion',
    'Sudden loss or blurring of vision',
    'Sudden dizziness or loss of balance',
    'Sudden severe headache'
  ],

  ARRAY[
    'Face drooping on one side',
    'Weakness in one arm or leg',
    'Slurred speech or inability to speak',
    'Sudden loss of coordination',
    'Sudden vision loss',
    'Sudden severe headache with neurological symptoms'
  ],

  ARRAY[
    'Control high blood pressure',
    'Manage diabetes',
    'Avoid tobacco',
    'Maintain regular physical activity',
    'Follow a balanced diet',
    'Manage cholesterol',
    'Seek medical care for heart rhythm disorders',
    'Attend follow-up appointments after a previous stroke'
  ],

  'A suspected stroke requires immediate emergency medical assessment. Brain imaging, usually CT or MRI, helps clinicians distinguish between blocked-vessel and bleeding-related stroke. Treatment depends on the type, location, severity and time since symptoms began. Rehabilitation may include physiotherapy, speech therapy and occupational therapy.',

  'Specialist treatment may involve clot-dissolving medicines or procedures to remove a clot in selected ischaemic strokes. Haemorrhagic stroke may require blood pressure management, specialist monitoring or surgery. These treatments are time-sensitive and must be selected by qualified clinicians. Do not self-administer aspirin for a suspected stroke because bleeding must first be excluded.',

  ARRAY[
    'Permanent weakness or paralysis',
    'Speech and communication difficulties',
    'Swallowing difficulties',
    'Memory and cognitive impairment',
    'Vision problems',
    'Disability',
    'Death'
  ],

  'critical',

  'emergency',

  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Stroke Fact Sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/stroke",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',

  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 3. CORONARY HEART DISEASE
-- =====================================================

INSERT INTO public.medical_knowledge (
  title,
  slug,
  category,
  body_system,
  summary,
  description,
  causes,
  risk_factors,
  symptoms,
  warning_signs,
  prevention,
  treatment_information,
  medication_information,
  possible_complications,
  severity_level,
  urgency_level,
  evidence_level,
  references,
  review_status,
  published
)
VALUES (
  'Coronary Heart Disease',

  'coronary-heart-disease',

  'disease',

  'cardiovascular',

  'Coronary heart disease occurs when the arteries supplying blood to the heart become narrowed or blocked, commonly because of atherosclerosis.',

  'The coronary arteries deliver oxygen-rich blood to the heart muscle. Fatty deposits and inflammatory changes can gradually narrow these arteries. Reduced blood flow may cause chest discomfort known as angina. A complete or sudden blockage can cause a heart attack.',

  ARRAY[
    'Atherosclerosis',
    'Accumulation of fatty deposits in coronary arteries',
    'Inflammation and damage affecting artery walls',
    'Formation of blood clots over a narrowed artery'
  ],

  ARRAY[
    'High blood pressure',
    'High LDL cholesterol',
    'Diabetes',
    'Smoking',
    'Family history of early heart disease',
    'Physical inactivity',
    'Overweight or obesity',
    'Unhealthy dietary patterns',
    'Increasing age'
  ],

  ARRAY[
    'Chest pressure or discomfort',
    'Chest pain during physical activity',
    'Shortness of breath',
    'Unusual fatigue',
    'Discomfort spreading to the arm, shoulder, neck or jaw',
    'Symptoms that improve with rest in some people with angina'
  ],

  ARRAY[
    'Persistent or severe chest pressure',
    'Chest discomfort with sweating',
    'Chest pain with difficulty breathing',
    'Pain spreading to the arm, jaw, back or shoulder',
    'Sudden collapse or loss of consciousness',
    'Chest discomfort accompanied by nausea or severe weakness'
  ],

  ARRAY[
    'Avoid tobacco',
    'Maintain regular physical activity',
    'Eat a balanced diet',
    'Manage blood pressure',
    'Manage cholesterol',
    'Control diabetes',
    'Maintain a healthy weight',
    'Attend cardiovascular health checks'
  ],

  'Treatment depends on the extent of coronary artery disease and the patient’s clinical condition. Management may involve lifestyle changes, prescribed medicines, cardiac rehabilitation, angioplasty or coronary artery bypass surgery. Suspected heart attack requires emergency assessment.',

  'Clinicians may prescribe medicines such as antiplatelet agents, cholesterol-lowering medicines, beta blockers or other medicines depending on the patient. The choice requires professional assessment of bleeding risk, blood pressure, kidney function, heart function and drug interactions.',

  ARRAY[
    'Heart attack',
    'Heart failure',
    'Abnormal heart rhythms',
    'Reduced exercise tolerance',
    'Cardiac arrest',
    'Death'
  ],

  'high',

  'urgent',

  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Cardiovascular Diseases Fact Sheet",
      "url": "https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-%28cvds%29",
      "type": "official_health_guidance"
    }
  ]'::jsonb,

  'draft',

  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- END OF BATCH 01
-- =====================================================
--
-- All three records remain:
-- review_status = draft
-- published = false
--
-- They will not appear in the public library.
-- A qualified medical reviewer must approve them.
-- =====================================================
