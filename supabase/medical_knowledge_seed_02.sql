-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 02: BLOOD DISORDERS
-- =====================================================
-- Educational draft content.
-- Qualified healthcare professional review required.
-- All records remain unpublished.
-- =====================================================


-- =====================================================
-- 1. SICKLE CELL DISEASE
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
  'Sickle Cell Disease',
  'sickle-cell-disease',
  'disease',
  'blood',

  'Sickle cell disease is an inherited blood disorder in which red blood cells can become rigid and sickle-shaped, potentially blocking blood flow and reducing oxygen delivery.',

  'Sickle cell disease is caused by inherited changes in the haemoglobin gene. Normal red blood cells are flexible and round, but sickle haemoglobin can cause cells to become rigid and crescent-shaped. These cells may break down prematurely and obstruct small blood vessels. The condition is inherited and is not contagious.',

  ARRAY[
    'Inherited changes affecting the haemoglobin gene',
    'Receiving disease-causing haemoglobin variants from both parents'
  ],

  ARRAY[
    'Having parents who carry sickle haemoglobin variants',
    'Family history of sickle cell disease',
    'Inheriting two relevant haemoglobin variants'
  ],

  ARRAY[
    'Episodes of severe pain',
    'Fatigue',
    'Jaundice',
    'Swelling of hands and feet',
    'Frequent infections',
    'Delayed growth in children',
    'Anaemia'
  ],

  ARRAY[
    'Fever requiring urgent medical assessment',
    'Chest pain or difficulty breathing',
    'Sudden weakness or difficulty speaking',
    'Severe uncontrolled pain',
    'Sudden vision changes',
    'Pale appearance with extreme weakness',
    'Sudden severe abdominal swelling or pain'
  ],

  ARRAY[
    'Genetic counselling for families',
    'Newborn screening where available',
    'Early diagnosis and regular specialist care',
    'Following an individualized treatment plan',
    'Maintaining adequate hydration',
    'Avoiding extreme temperature exposure',
    'Staying up to date with recommended vaccinations'
  ],

  'Management requires individualized care. It may include pain management, infection prevention, regular monitoring, blood transfusions and disease-modifying treatments. Stem cell transplantation or gene-based treatments may be options for selected patients in specialist centres. Treatment availability varies by location.',

  'Hydroxyurea may be prescribed to reduce painful episodes and certain complications. Other treatments depend on the patient and local availability. Antibiotics may be used for infection prevention in selected children. Blood transfusions require careful medical supervision because repeated transfusions can cause iron overload and other complications.',

  ARRAY[
    'Acute chest syndrome',
    'Stroke',
    'Severe infections',
    'Kidney complications',
    'Eye damage',
    'Chronic pain',
    'Organ damage',
    'Pregnancy complications'
  ],

  'high',
  'urgent',
  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Sickle-cell disease",
      "url": "https://www.who.int/news-room/fact-sheets/detail/sickle-cell-disease",
      "type": "official_health_guidance"
    },
    {
      "organization": "CDC",
      "title": "About Sickle Cell Disease",
      "url": "https://www.cdc.gov/sickle-cell/about/index.html",
      "type": "public_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 2. ANAEMIA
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
  'Anaemia',
  'anaemia',
  'disease',
  'blood',

  'Anaemia occurs when the body has insufficient healthy red blood cells or haemoglobin to carry adequate oxygen to its tissues.',

  'Anaemia is a condition rather than one single disease. It may result from reduced red blood cell production, increased destruction of red blood cells or blood loss. Iron deficiency is a common cause, but vitamin deficiencies, inherited blood disorders, chronic illnesses and other conditions can also cause anaemia.',

  ARRAY[
    'Iron deficiency',
    'Vitamin B12 deficiency',
    'Folate deficiency',
    'Blood loss',
    'Inherited blood disorders',
    'Chronic kidney disease',
    'Chronic inflammation',
    'Increased destruction of red blood cells'
  ],

  ARRAY[
    'Heavy menstrual bleeding',
    'Pregnancy',
    'Poor dietary intake',
    'Gastrointestinal bleeding',
    'Chronic infections',
    'Inherited blood disorders',
    'Certain chronic medical conditions',
    'Intestinal conditions affecting nutrient absorption'
  ],

  ARRAY[
    'Tiredness',
    'Weakness',
    'Pale skin or inner eyelids',
    'Dizziness',
    'Headaches',
    'Shortness of breath during activity',
    'Rapid heartbeat',
    'Cold hands and feet'
  ],

  ARRAY[
    'Chest pain',
    'Difficulty breathing at rest',
    'Fainting',
    'Severe weakness',
    'Rapid heartbeat with dizziness',
    'Heavy or uncontrolled bleeding',
    'Black or bloody stools'
  ],

  ARRAY[
    'Eat a balanced diet containing iron-rich foods',
    'Include appropriate sources of vitamin B12 and folate',
    'Identify and treat causes of blood loss',
    'Attend antenatal and routine medical checks',
    'Seek assessment for persistent fatigue',
    'Follow medical advice for chronic conditions'
  ],

  'Treatment depends on the underlying cause and severity. A clinician may request a full blood count, iron studies, vitamin levels or further investigations. Treatment may involve dietary changes, supplements, treatment of bleeding or management of an underlying illness. Severe cases may require hospital care or blood transfusion.',

  'Iron supplements may be prescribed for confirmed iron-deficiency anaemia. Vitamin B12 or folate may be prescribed when a deficiency is identified. Iron should not be taken routinely without appropriate assessment because not all anaemia is caused by iron deficiency. Treatment should be based on the confirmed cause.',

  ARRAY[
    'Severe fatigue',
    'Reduced physical capacity',
    'Heart strain in severe cases',
    'Pregnancy complications',
    'Developmental concerns in children',
    'Complications related to the underlying cause'
  ],

  'moderate',
  'soon',
  'high',

  '[
    {
      "organization": "World Health Organization",
      "title": "Anaemia",
      "url": "https://www.who.int/health-topics/anaemia",
      "type": "official_health_guidance"
    },
    {
      "organization": "NHS",
      "title": "Iron deficiency anaemia",
      "url": "https://www.nhs.uk/conditions/iron-deficiency-anaemia/",
      "type": "clinical_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- 3. HAEMOPHILIA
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
  'Haemophilia',
  'haemophilia',
  'disease',
  'blood',

  'Haemophilia is an inherited bleeding disorder in which the blood does not clot properly because certain clotting factors are missing or reduced.',

  'Haemophilia is usually caused by genetic changes affecting clotting factor VIII or factor IX. Haemophilia A involves factor VIII deficiency, while haemophilia B involves factor IX deficiency. Bleeding may occur after injuries, medical procedures or spontaneously in severe cases.',

  ARRAY[
    'Inherited genetic changes affecting clotting factors',
    'Reduced factor VIII activity in haemophilia A',
    'Reduced factor IX activity in haemophilia B',
    'Rarely, acquired haemophilia can develop because of antibodies against clotting factors'
  ],

  ARRAY[
    'Family history of haemophilia',
    'Inheriting a disease-causing genetic variant',
    'Certain rare acquired immune conditions'
  ],

  ARRAY[
    'Prolonged bleeding after injuries',
    'Easy bruising',
    'Frequent nosebleeds',
    'Bleeding into joints',
    'Joint pain or swelling',
    'Bleeding into muscles',
    'Prolonged bleeding after dental procedures'
  ],

  ARRAY[
    'Head injury in someone with haemophilia',
    'Severe headache after a possible head injury',
    'Sudden weakness or confusion',
    'Uncontrolled bleeding',
    'Severe abdominal or back pain',
    'Painful swollen joints',
    'Blood in urine or stool'
  ],

  ARRAY[
    'Genetic counselling for affected families',
    'Early diagnosis',
    'Regular specialist follow-up',
    'Avoiding activities with high injury risk when advised',
    'Informing healthcare professionals before procedures',
    'Following an individualized bleeding management plan'
  ],

  'Haemophilia is managed by specialist healthcare teams. Treatment may include replacement of the missing clotting factor, preventive therapy, treatment of bleeding episodes and monitoring for complications. Treatment plans depend on haemophilia type, severity and individual circumstances.',

  'Factor VIII or factor IX replacement products may be used. Some patients with haemophilia A may be suitable for emicizumab preventive treatment. Other therapies may be considered by specialists. Medicines that increase bleeding risk, including certain painkillers, should not be used without professional advice.',

  ARRAY[
    'Joint damage from repeated bleeding',
    'Chronic pain',
    'Muscle damage',
    'Severe internal bleeding',
    'Life-threatening bleeding',
    'Complications from inhibitors against clotting factor treatment'
  ],

  'high',
  'urgent',
  'high',

  '[
    {
      "organization": "World Federation of Hemophilia",
      "title": "What is Hemophilia?",
      "url": "https://wfh.org/about-bleeding-disorders/",
      "type": "specialist_health_guidance"
    },
    {
      "organization": "CDC",
      "title": "About Hemophilia",
      "url": "https://www.cdc.gov/hemophilia/about/index.html",
      "type": "public_health_guidance"
    }
  ]'::jsonb,

  'draft',
  false
)
ON CONFLICT (slug) DO NOTHING;


-- =====================================================
-- END OF BATCH 02
-- =====================================================
--
-- Three blood disorder records created as drafts.
-- No record is automatically approved or published.
-- =====================================================
