-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 03: RESPIRATORY DISEASES
-- =====================================================
-- Educational draft content.
-- Medical professional review is required.
-- All records remain unpublished.
-- =====================================================

-- =====================================================
-- 1. ASTHMA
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
'Asthma',
'asthma',
'disease',
'respiratory',

'Asthma is a chronic respiratory condition in which inflammation and narrowing of the airways cause episodes of coughing, wheezing, chest tightness and difficulty breathing.',

'Asthma affects the airways that carry air into and out of the lungs. The airways can become inflamed and narrow, sometimes producing excess mucus. Symptoms may vary over time and can worsen during an asthma attack. Asthma affects both children and adults.',

ARRAY[
'Complex interaction of genetic and environmental factors',
'Airway inflammation and increased sensitivity',
'Exposure to allergens and respiratory irritants'
],

ARRAY[
'Family history of asthma',
'Allergic conditions such as eczema or allergic rhinitis',
'Exposure to tobacco smoke',
'Air pollution',
'Dust mites and mould',
'Occupational exposure to chemicals and fumes',
'Respiratory infections',
'Obesity'
],

ARRAY[
'Wheezing',
'Persistent or recurrent cough',
'Shortness of breath',
'Chest tightness',
'Night-time coughing',
'Symptoms that worsen during exercise or exposure to triggers'
],

ARRAY[
'Severe difficulty breathing',
'Inability to speak in complete sentences because of breathlessness',
'Blue or grey lips',
'Confusion or extreme drowsiness',
'Symptoms that do not improve with the prescribed reliever treatment',
'Rapid worsening of breathing'
],

ARRAY[
'Avoid tobacco smoke',
'Reduce exposure to known personal triggers',
'Reduce indoor dust and mould where possible',
'Follow an individualized asthma action plan',
'Use prescribed inhalers correctly',
'Attend regular medical reviews',
'Keep recommended vaccinations up to date'
],

'Asthma is usually manageable with appropriate treatment. Diagnosis may involve clinical assessment and lung-function testing such as spirometry. Treatment commonly includes inhaled anti-inflammatory medicines and bronchodilators. The treatment plan should be individualized by a qualified healthcare professional.',

'Inhaled corticosteroids reduce airway inflammation. Bronchodilators help open narrowed airways. Some treatment plans use combination inhalers. Examples include medicines containing budesonide, beclometasone or salbutamol. The correct medicine and regimen depend on the patient. A reliever inhaler alone may not provide adequate long-term control for many patients. Follow current clinical guidance and professional advice.',

ARRAY[
'Severe asthma attacks',
'Sleep disturbance',
'Reduced ability to exercise',
'Emergency hospital treatment',
'Respiratory failure in severe attacks'
],

'high',
'urgent',
'high',

'[
{
"organization": "World Health Organization",
"title": "Asthma Fact Sheet",
"url": "https://www.who.int/news-room/fact-sheets/detail/asthma",
"type": "official_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. CHRONIC OBSTRUCTIVE PULMONARY DISEASE (COPD)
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
'Chronic Obstructive Pulmonary Disease (COPD)',
'chronic-obstructive-pulmonary-disease',
'disease',
'respiratory',

'COPD is a chronic lung disease that restricts airflow and makes breathing difficult. It includes conditions such as emphysema and chronic bronchitis.',

'COPD causes persistent breathing difficulties because of damage to the lungs and narrowing of the airways. Symptoms often develop gradually. The condition may include chronic bronchitis, emphysema or a combination of both. Spirometry is an important test used to confirm airflow obstruction.',

ARRAY[
'Long-term tobacco smoke exposure',
'Indoor air pollution',
'Outdoor air pollution',
'Occupational exposure to dust and chemicals',
'Alpha-1 antitrypsin deficiency'
],

ARRAY[
'Smoking',
'Second-hand tobacco smoke',
'Exposure to smoke from cooking fuels',
'Long-term exposure to industrial dust',
'Occupational chemical exposure',
'History of childhood respiratory problems',
'Genetic susceptibility'
],

ARRAY[
'Persistent cough',
'Coughing up mucus',
'Shortness of breath',
'Wheezing',
'Chest tightness',
'Frequent respiratory infections',
'Fatigue'
],

ARRAY[
'Severe or rapidly worsening breathlessness',
'Blue or grey lips',
'Confusion or unusual drowsiness',
'Severe chest pain',
'Coughing up significant amounts of blood',
'Difficulty breathing despite prescribed treatment'
],

ARRAY[
'Avoid smoking and tobacco exposure',
'Avoid indoor cooking smoke where possible',
'Improve ventilation',
'Reduce occupational dust and chemical exposure',
'Maintain recommended vaccinations',
'Seek early assessment for persistent respiratory symptoms',
'Follow prescribed pulmonary rehabilitation programmes'
],

'COPD cannot usually be reversed, but treatment can improve symptoms and quality of life. Diagnosis requires clinical assessment and usually spirometry. Management may include smoking cessation support, inhaled medicines, pulmonary rehabilitation, vaccination and oxygen therapy for selected patients.',

'Bronchodilator inhalers are commonly used. Some patients may also require inhaled corticosteroids in combination with other medicines. Antibiotics or oral corticosteroids may be prescribed for selected exacerbations. Long-term oxygen therapy is reserved for patients meeting clinical criteria. Medication selection must be made by a healthcare professional.',

ARRAY[
'Frequent respiratory infections',
'Severe breathing limitations',
'Respiratory failure',
'Heart complications',
'Reduced physical activity',
'Anxiety and depression',
'Increased risk of lung cancer'
],

'high',
'soon',
'high',

'[
{
"organization": "World Health Organization",
"title": "Chronic Obstructive Pulmonary Disease Fact Sheet",
"url": "https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-%28copd%29",
"type": "official_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. PNEUMONIA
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
'Pneumonia',
'pneumonia',
'disease',
'respiratory',

'Pneumonia is an infection of one or both lungs that causes inflammation in the air sacs. The air sacs may fill with fluid or pus, making breathing difficult.',

'Pneumonia can be caused by bacteria, viruses and, less commonly, fungi. It can affect people of all ages but may be particularly dangerous for young children, older adults and people with weakened immune systems. Clinical assessment helps determine the likely cause and appropriate treatment.',

ARRAY[
'Bacterial infections',
'Viral infections',
'Fungal infections',
'Aspiration of food, liquid or other material into the lungs'
],

ARRAY[
'Young age, especially infancy',
'Older age',
'Weakened immune system',
'Chronic lung disease',
'Heart disease',
'Diabetes',
'Malnutrition',
'Smoking',
'Recent respiratory infection'
],

ARRAY[
'Cough',
'Fever',
'Chills',
'Shortness of breath',
'Chest pain when breathing or coughing',
'Fatigue',
'Rapid breathing',
'Reduced appetite'
],

ARRAY[
'Severe difficulty breathing',
'Blue or grey lips',
'Confusion',
'Persistent or worsening chest pain',
'Inability to drink or keep fluids down',
'Reduced consciousness',
'Severe dehydration',
'Danger signs in an infant such as inability to feed or severe chest indrawing'
],

ARRAY[
'Follow recommended vaccination schedules',
'Wash hands regularly',
'Avoid tobacco smoke',
'Improve indoor ventilation',
'Maintain good nutrition',
'Seek medical care for worsening respiratory infections',
'Follow infection prevention guidance'
],

'Treatment depends on the cause, severity and age of the patient. Bacterial pneumonia may require antibiotics. Viral pneumonia generally requires supportive care, although specific antiviral treatment may be appropriate for certain infections. Severe pneumonia may require hospitalization, oxygen or other supportive treatment. A clinician should determine the appropriate treatment.',

'Antibiotics are used when bacterial pneumonia is suspected or confirmed, according to clinical assessment and local treatment guidelines. Antibiotics do not treat viral infections. Other medicines may be used to manage fever or other symptoms. Oxygen and hospital treatment may be required in severe cases. Patients should not self-prescribe antibiotics.',

ARRAY[
'Respiratory failure',
'Sepsis',
'Fluid accumulation around the lungs',
'Lung abscess',
'Severe dehydration',
'Death in severe cases'
],

'high',
'urgent',
'high',

'[
{
"organization": "World Health Organization",
"title": "Pneumonia in Children",
"url": "https://www.who.int/news-room/fact-sheets/detail/pneumonia",
"type": "official_health_guidance"
},
{
"organization": "World Health Organization",
"title": "Pneumonia",
"url": "https://www.who.int/health-topics/pneumonia",
"type": "official_health_topic"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 03
-- =====================================================

-- Three respiratory disease records created as drafts.
-- No record is automatically approved or published.
-- =====================================================
