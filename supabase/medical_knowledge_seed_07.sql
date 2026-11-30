-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 07: BRAIN AND NERVOUS SYSTEM
-- =====================================================
-- Educational draft content.
-- Qualified medical review required.
-- All records remain unpublished.
-- =====================================================

-- =====================================================
-- 1. EPILEPSY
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
'Epilepsy',
'epilepsy',
'disease',
'nervous_system',

'Epilepsy is a neurological disorder characterized by an enduring tendency to experience recurrent unprovoked seizures.',

'Seizures occur because of abnormal electrical activity in the brain. They can affect awareness, movement, sensation or behaviour. A single seizure does not automatically mean someone has epilepsy. Diagnosis requires clinical assessment and may involve EEG, brain imaging and other investigations.',

ARRAY[
'Genetic factors',
'Previous brain injury',
'Stroke',
'Brain infections',
'Brain tumours',
'Developmental brain conditions',
'Unknown causes'
],

ARRAY[
'Family history of epilepsy',
'Previous significant head injury',
'History of stroke',
'Previous brain infection',
'Certain developmental conditions',
'Certain neurological disorders'
],

ARRAY[
'Episodes of uncontrolled shaking',
'Temporary loss of awareness',
'Sudden staring episodes',
'Unusual sensations',
'Temporary confusion',
'Sudden muscle stiffness',
'Unexplained episodes of altered behaviour'
],

ARRAY[
'A seizure lasting five minutes or longer',
'Repeated seizures without recovery between them',
'Difficulty breathing after a seizure',
'A seizure occurring in water',
'A first known seizure',
'Injury during a seizure',
'A seizure during pregnancy'
],

ARRAY[
'Take prescribed seizure medicines consistently',
'Attend neurological follow-up appointments',
'Identify personal seizure triggers where possible',
'Maintain regular sleep',
'Avoid excessive alcohol consumption',
'Follow individualized safety advice',
'Discuss driving and occupational safety with a clinician'
],

'Treatment depends on seizure type, epilepsy syndrome, age and other medical conditions. Management may include anti-seizure medicines, specialist dietary therapy, epilepsy surgery or selected neuromodulation procedures. Treatment should be supervised by a qualified healthcare professional.',

'Anti-seizure medicines include several different drug classes. Examples include levetiracetam, lamotrigine and sodium valproate. Medicine selection requires careful assessment of seizure type, pregnancy potential, interactions and other risks. Sodium valproate has important pregnancy-related risks and must only be considered under appropriate specialist safeguards. Patients should never abruptly stop anti-seizure medicines without medical advice.',

ARRAY[
'Status epilepticus',
'Injury during seizures',
'Learning or memory difficulties',
'Emotional and psychological difficulties',
'Sudden unexpected death in epilepsy',
'Reduced quality of life'
],

'high',
'urgent',
'high',

'[
{
"organization": "World Health Organization",
"title": "Epilepsy Fact Sheet",
"url": "https://www.who.int/news-room/fact-sheets/detail/epilepsy",
"type": "official_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. MIGRAINE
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
'Migraine',
'migraine',
'disease',
'nervous_system',

'Migraine is a neurological condition that causes recurrent headache attacks, often accompanied by nausea and sensitivity to light or sound.',

'Migraine attacks can last hours or days and may interfere with everyday activities. Some people experience an aura, which can involve temporary visual, sensory or speech disturbances. Migraine is more than an ordinary headache and requires appropriate assessment when symptoms are recurrent or disabling.',

ARRAY[
'Complex neurological mechanisms',
'Genetic susceptibility',
'Changes in brain signalling and pain pathways'
],

ARRAY[
'Family history of migraine',
'Hormonal changes',
'Irregular sleep',
'Stress',
'Dehydration',
'Skipping meals',
'Certain individual food or environmental triggers'
],

ARRAY[
'Moderate or severe headache',
'Throbbing or pulsating head pain',
'Pain that may affect one or both sides of the head',
'Nausea',
'Vomiting',
'Sensitivity to light',
'Sensitivity to sound',
'Visual or sensory aura in some people'
],

ARRAY[
'Sudden extremely severe headache',
'New weakness on one side of the body',
'New difficulty speaking',
'New confusion',
'Headache with fever and neck stiffness',
'Headache following significant head injury',
'New severe headache during pregnancy or after childbirth',
'New headache with vision loss'
],

ARRAY[
'Maintain regular sleep patterns',
'Drink adequate fluids',
'Avoid skipping meals',
'Identify and manage individual triggers',
'Maintain regular physical activity',
'Keep a headache diary',
'Seek medical assessment for frequent attacks'
],

'Management includes identifying triggers, acute treatment and preventive treatment when needed. A clinician should assess recurrent headaches and exclude other causes. Frequent or disabling attacks may require specialist evaluation.',

'Treatment may include selected pain relievers, migraine-specific medicines such as triptans, anti-nausea medicines or preventive therapies. The choice depends on medical history, cardiovascular risks, pregnancy status and medication-overuse risk. Frequent use of headache medicines can itself worsen headaches.',

ARRAY[
'Chronic migraine',
'Medication-overuse headache',
'Reduced ability to work or study',
'Sleep disruption',
'Anxiety and depression'
],

'moderate',
'soon',
'high',

'[
{
"organization": "World Health Organization",
"title": "Headache Disorders",
"url": "https://www.who.int/news-room/fact-sheets/detail/headache-disorders",
"type": "official_health_guidance"
},
{
"organization": "NHS",
"title": "Migraine",
"url": "https://www.nhs.uk/conditions/migraine/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. PARKINSON'S DISEASE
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
'Parkinson''s Disease',
'parkinsons-disease',
'disease',
'nervous_system',

'Parkinson''s disease is a progressive neurological condition that affects movement, balance and other functions of the nervous system.',

'Parkinson''s disease is associated with the loss of dopamine-producing nerve cells in a region of the brain involved in movement control. Symptoms usually develop gradually and vary between individuals. There is no single test that confirms every case; diagnosis is based on specialist clinical assessment.',

ARRAY[
'Loss of dopamine-producing nerve cells',
'Complex interaction of genetic and environmental factors',
'Most cases have no single identifiable cause'
],

ARRAY[
'Increasing age',
'Family history in some cases',
'Certain genetic variants',
'Some environmental exposures'
],

ARRAY[
'Tremor, often beginning in one hand',
'Slowness of movement',
'Muscle stiffness',
'Balance difficulties',
'Reduced facial expression',
'Changes in handwriting',
'Sleep problems',
'Constipation'
],

ARRAY[
'Repeated falls',
'Sudden severe confusion',
'Difficulty swallowing',
'Severe mobility deterioration',
'New neurological symptoms requiring urgent assessment'
],

ARRAY[
'Maintain regular physical activity',
'Attend neurological follow-up',
'Follow physiotherapy recommendations',
'Maintain balanced nutrition',
'Review medicines regularly with a clinician',
'Use appropriate fall-prevention measures'
],

'There is currently no established cure, but treatment can improve symptoms and quality of life. Management may involve medication, physiotherapy, occupational therapy, speech therapy, exercise and selected surgical procedures such as deep brain stimulation.',

'Levodopa combined with carbidopa or benserazide is commonly used to manage motor symptoms. Other medicines may be considered depending on symptoms and individual circumstances. Treatment can require adjustment over time because benefits and adverse effects may change.',

ARRAY[
'Falls and fractures',
'Swallowing difficulties',
'Speech difficulties',
'Sleep disturbances',
'Depression and anxiety',
'Cognitive impairment',
'Reduced independence'
],

'high',
'soon',
'high',

'[
{
"organization": "National Institute of Neurological Disorders and Stroke",
"title": "Parkinson''s Disease",
"url": "https://www.ninds.nih.gov/health-information/disorders/parkinsons-disease",
"type": "official_neurological_guidance"
},
{
"organization": "NHS",
"title": "Parkinson''s Disease",
"url": "https://www.nhs.uk/conditions/parkinsons-disease/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 4. MENINGITIS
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
'Meningitis',
'meningitis',
'disease',
'nervous_system',

'Meningitis is inflammation of the protective membranes surrounding the brain and spinal cord. Bacterial meningitis is a medical emergency.',

'Meningitis may be caused by bacteria, viruses, fungi and other conditions. Bacterial meningitis can progress rapidly and may cause severe illness or death. Symptoms can differ by age, and infants may show less typical signs. Immediate medical assessment is essential when meningitis is suspected.',

ARRAY[
'Bacterial infections',
'Viral infections',
'Fungal infections',
'Certain non-infectious inflammatory conditions'
],

ARRAY[
'Close contact with an infected person in certain forms',
'Incomplete vaccination',
'Weakened immune system',
'Young infancy',
'Crowded living conditions',
'Certain underlying medical conditions'
],

ARRAY[
'Fever',
'Headache',
'Neck stiffness',
'Nausea',
'Vomiting',
'Sensitivity to light',
'Confusion',
'Drowsiness'
],

ARRAY[
'Fever with severe headache and neck stiffness',
'Confusion or reduced consciousness',
'Seizures',
'A rapidly spreading rash that does not fade under pressure',
'Cold hands and feet with severe illness',
'Rapid breathing',
'In infants, poor feeding, unusual sleepiness or a bulging fontanelle'
],

ARRAY[
'Follow recommended meningitis vaccination schedules',
'Seek prompt assessment after relevant exposure',
'Follow public health advice during outbreaks',
'Maintain appropriate infection prevention practices',
'Use preventive antibiotics only when prescribed for eligible close contacts'
],

'Suspected meningitis requires immediate hospital assessment. Investigations may include blood tests, cultures and lumbar puncture when clinically appropriate. Bacterial meningitis requires urgent antibiotics and supportive hospital care. Viral meningitis may require supportive care or specific antiviral treatment depending on the cause.',

'Antibiotics must be started urgently when bacterial meningitis is suspected, according to emergency clinical protocols. The choice depends on age, likely organism, local resistance and clinical circumstances. Corticosteroids may be used in selected cases. Antiviral medicines are appropriate for certain viral causes. Treatment must never be delayed while seeking online advice.',

ARRAY[
'Hearing loss',
'Brain injury',
'Seizures',
'Learning difficulties',
'Limb or tissue damage in severe bloodstream infection',
'Hydrocephalus',
'Death'
],

'critical',
'emergency',
'high',

'[
{
"organization": "World Health Organization",
"title": "Meningitis",
"url": "https://www.who.int/news-room/fact-sheets/detail/meningitis",
"type": "official_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 07
-- =====================================================

-- Four neurological disease records created.
-- All records remain drafts and unpublished.
-- =====================================================
