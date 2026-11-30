-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 04: DIGESTIVE SYSTEM
-- =====================================================
-- Educational draft records.
-- Qualified healthcare professional review required.
-- All records remain unpublished.
-- =====================================================

-- =====================================================
-- 1. GASTRITIS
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
'Gastritis',
'gastritis',
'disease',
'digestive',

'Gastritis is inflammation of the stomach lining. It may develop suddenly or gradually and can cause upper abdominal discomfort, nausea and indigestion.',

'Gastritis describes inflammation of the stomach lining. It can be acute or chronic. Some people have no symptoms, while others experience abdominal discomfort and digestive symptoms. Diagnosis may require clinical assessment and tests to identify the underlying cause.',

ARRAY[
'Helicobacter pylori infection',
'Regular use of certain anti-inflammatory medicines',
'Excessive alcohol consumption',
'Autoimmune inflammation affecting the stomach',
'Severe physical illness or physiological stress',
'Bile reflux'
],

ARRAY[
'H. pylori infection',
'Frequent use of NSAID medicines',
'Smoking',
'Excessive alcohol consumption',
'Autoimmune conditions',
'Previous stomach surgery',
'Certain serious illnesses'
],

ARRAY[
'Upper abdominal pain or discomfort',
'Nausea',
'Vomiting',
'Indigestion',
'Feeling full after eating',
'Abdominal bloating',
'Reduced appetite'
],

ARRAY[
'Vomiting blood',
'Vomiting material resembling coffee grounds',
'Black tarry stools',
'Severe or sudden abdominal pain',
'Fainting or severe weakness',
'Persistent vomiting',
'Unexplained weight loss'
],

ARRAY[
'Avoid unnecessary use of anti-inflammatory pain medicines',
'Avoid excessive alcohol consumption',
'Avoid smoking',
'Seek assessment for persistent digestive symptoms',
'Follow appropriate hygiene practices',
'Complete prescribed treatment for confirmed H. pylori infection'
],

'Treatment depends on the underlying cause. A healthcare professional may recommend testing for H. pylori, reviewing medicines, reducing stomach acid or treating an identified infection. Persistent or severe symptoms may require specialist assessment and endoscopy.',

'Treatment may involve proton pump inhibitors, other acid-reducing medicines or antibiotics when H. pylori infection is confirmed. The antibiotic combination must follow appropriate clinical guidance and local resistance patterns. Patients should not independently stop prescribed medicines or begin antibiotic treatment.',

ARRAY[
'Peptic ulcer formation',
'Gastrointestinal bleeding',
'Iron-deficiency anaemia from chronic bleeding',
'Stomach lining damage',
'Complications associated with untreated underlying infection'
],

'moderate',
'soon',
'high',

'[
{
"organization": "NHS",
"title": "Gastritis",
"url": "https://www.nhs.uk/conditions/gastritis/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. PEPTIC ULCER DISEASE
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
'Peptic Ulcer Disease',
'peptic-ulcer-disease',
'disease',
'digestive',

'Peptic ulcer disease occurs when sores develop in the lining of the stomach or upper small intestine. Common causes include H. pylori infection and certain anti-inflammatory medicines.',

'Peptic ulcers are open sores that develop in the stomach or duodenum. They occur when the protective lining of the digestive tract is damaged. Some ulcers cause persistent discomfort, while others may lead to serious bleeding or perforation. Proper investigation is important because abdominal pain has many possible causes.',

ARRAY[
'Helicobacter pylori infection',
'Regular use of non-steroidal anti-inflammatory medicines',
'Other less common medical conditions affecting the digestive tract'
],

ARRAY[
'H. pylori infection',
'Frequent use of medicines such as ibuprofen or naproxen',
'Previous peptic ulcer',
'Smoking',
'Older age',
'Certain serious chronic illnesses'
],

ARRAY[
'Burning or aching upper abdominal pain',
'Indigestion',
'Bloating',
'Nausea',
'Feeling full quickly',
'Vomiting',
'Discomfort that may occur at night'
],

ARRAY[
'Vomiting bright red blood',
'Vomiting material resembling coffee grounds',
'Black sticky stools',
'Sudden severe abdominal pain',
'A very tender or rigid abdomen',
'Fainting or collapse',
'Signs of significant blood loss'
],

ARRAY[
'Avoid unnecessary use of NSAID medicines',
'Discuss pain medicine alternatives with a clinician when appropriate',
'Avoid smoking',
'Seek assessment for persistent upper abdominal pain',
'Complete prescribed H. pylori treatment',
'Attend follow-up testing when recommended'
],

'Diagnosis may involve H. pylori testing, blood or stool tests and upper gastrointestinal endoscopy. Treatment depends on the cause and may include acid suppression, eradication of H. pylori and review of medicines that damage the stomach lining. Complicated ulcers require urgent hospital treatment.',

'Proton pump inhibitors are commonly used to help ulcers heal. Confirmed H. pylori infection requires an appropriate combination of antibiotics and acid-suppressing treatment. The specific regimen depends on local antibiotic resistance, allergies and previous treatment. Do not self-prescribe antibiotics or stop prescribed treatment early.',

ARRAY[
'Bleeding from the stomach or intestine',
'Perforation of the stomach or intestinal wall',
'Peritonitis',
'Gastric outlet obstruction',
'Iron-deficiency anaemia',
'Severe infection and shock following complications'
],

'high',
'urgent',
'high',

'[
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Peptic Ulcers",
"url": "https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/",
"type": "official_medical_guidance"
},
{
"organization": "NHS",
"title": "Stomach Ulcer",
"url": "https://www.nhs.uk/conditions/stomach-ulcer/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. INFECTIOUS GASTROENTERITIS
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
'Infectious Gastroenteritis',
'infectious-gastroenteritis',
'disease',
'digestive',

'Infectious gastroenteritis is an infection affecting the stomach and intestines. It commonly causes diarrhoea, vomiting and abdominal cramps.',

'Gastroenteritis may be caused by viruses, bacteria or parasites. Infection can spread through contaminated food, unsafe drinking water, contaminated surfaces or close contact with an infected person. Most uncomplicated cases improve with appropriate supportive care, but dehydration can become dangerous, especially in infants, young children and older adults.',

ARRAY[
'Viral infections such as norovirus and rotavirus',
'Bacterial infections such as Salmonella and certain strains of Escherichia coli',
'Parasitic infections such as Giardia',
'Consumption of contaminated food or water'
],

ARRAY[
'Unsafe drinking water',
'Poor food hygiene',
'Inadequate sanitation',
'Contact with an infected person',
'Young age',
'Older age',
'Weakened immune system',
'Malnutrition'
],

ARRAY[
'Diarrhoea',
'Vomiting',
'Nausea',
'Abdominal cramps',
'Fever',
'Reduced appetite',
'Weakness',
'Dehydration'
],

ARRAY[
'Blood in stool',
'Severe dehydration',
'Very little or no urine',
'Sunken eyes',
'Extreme weakness or lethargy',
'Inability to drink',
'Persistent vomiting',
'Confusion or unconsciousness',
'Severe abdominal pain'
],

ARRAY[
'Wash hands with soap and safe water',
'Drink treated or otherwise safe water',
'Prepare and store food hygienically',
'Wash fruits and vegetables appropriately',
'Use proper sanitation facilities',
'Follow recommended rotavirus vaccination schedules',
'Avoid preparing food for others while experiencing infectious diarrhoea'
],

'The most important treatment is replacing lost fluids and electrolytes. Oral rehydration solution is recommended for appropriate cases. Breastfeeding and suitable feeding should continue in children. Severe dehydration or shock requires urgent medical assessment and may require intravenous fluids. Bloody diarrhoea, persistent symptoms and suspected outbreaks need clinical evaluation.',

'Oral rehydration salts are used to replace water and electrolytes. Zinc supplementation may be recommended for children with diarrhoea according to applicable clinical guidelines. Antibiotics are not routinely needed and should only be used when clinically indicated. Antidiarrhoeal medicines may be unsafe in certain infections, particularly when blood or fever is present. Medication decisions require professional guidance.',

ARRAY[
'Dehydration',
'Electrolyte imbalance',
'Acute kidney injury',
'Malnutrition',
'Sepsis in severe infections',
'Shock',
'Death in severe untreated cases'
],

'moderate',
'urgent',
'high',

'[
{
"organization": "World Health Organization",
"title": "Diarrhoeal Disease",
"url": "https://www.who.int/news-room/fact-sheets/detail/Diarrhoeal-Disease",
"type": "official_health_guidance"
},
{
"organization": "Nigeria Centre for Disease Control and Prevention",
"title": "Diarrhoea and outbreak management guidance",
"url": "https://ncdc.gov.ng/",
"type": "national_public_health_reference"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 04
-- =====================================================

-- Three digestive disease records created as drafts.
-- No record is automatically approved or published.
-- =====================================================
