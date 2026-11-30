-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 08: ENDOCRINE AND HORMONAL DISORDERS
-- =====================================================
-- Educational draft content.
-- Qualified healthcare professional review required.
-- All records remain unpublished.
-- =====================================================

-- =====================================================
-- 1. TYPE 2 DIABETES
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
'Type 2 Diabetes',
'type-2-diabetes',
'disease',
'endocrine',

'Type 2 diabetes is a chronic metabolic condition in which the body does not use insulin effectively or cannot produce enough insulin to maintain normal blood glucose levels.',

'Insulin is a hormone produced by the pancreas that helps glucose enter body cells. In type 2 diabetes, insulin resistance and progressive impairment of insulin production cause blood glucose levels to rise. Diagnosis requires appropriate laboratory testing. It is different from type 1 diabetes.',

ARRAY[
'Insulin resistance',
'Progressive impairment of pancreatic beta-cell function',
'Complex genetic and environmental influences'
],

ARRAY[
'Family history of type 2 diabetes',
'Overweight or obesity',
'Physical inactivity',
'Previous gestational diabetes',
'Increasing age',
'High blood pressure',
'Prediabetes',
'Some ethnic and population-related risk factors'
],

ARRAY[
'Increased thirst',
'Frequent urination',
'Increased hunger',
'Unexplained weight changes',
'Fatigue',
'Blurred vision',
'Slow-healing wounds',
'Recurrent infections',
'May have no noticeable symptoms'
],

ARRAY[
'Vomiting with abdominal pain and severe weakness',
'Confusion or reduced consciousness',
'Severe dehydration',
'Difficulty breathing',
'Very high blood glucose with serious illness',
'Symptoms of severe hypoglycaemia in someone using glucose-lowering medicines'
],

ARRAY[
'Maintain regular physical activity',
'Eat a balanced diet',
'Maintain a healthy body weight where possible',
'Avoid tobacco',
'Attend recommended diabetes screening',
'Manage blood pressure and cholesterol',
'Follow medical advice for prediabetes'
],

'Management involves individualized nutrition, physical activity, glucose monitoring when appropriate and regular assessment of cardiovascular, kidney, eye and foot health. Some people require oral medicines, injectable medicines or insulin. Treatment goals should be agreed with a qualified healthcare professional.',

'Medicines may include metformin, SGLT2 inhibitors, GLP-1 receptor agonists, DPP-4 inhibitors, sulfonylureas or insulin. Selection depends on kidney function, cardiovascular disease, glucose levels, pregnancy status, cost and other individual factors. Some medicines can cause hypoglycaemia. Patients should not independently start or change treatment.',

ARRAY[
'Diabetic kidney disease',
'Diabetic eye disease',
'Nerve damage',
'Foot ulcers and amputations',
'Heart attack',
'Stroke',
'Hypoglycaemia related to treatment',
'Hyperglycaemic emergencies'
],

'high',
'soon',
'high',

'[
{
"organization": "World Health Organization",
"title": "Diabetes Fact Sheet",
"url": "https://www.who.int/news-room/fact-sheets/detail/diabetes",
"type": "official_health_guidance"
},
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Type 2 Diabetes",
"url": "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/type-2-diabetes",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. TYPE 1 DIABETES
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
'Type 1 Diabetes',
'type-1-diabetes',
'disease',
'endocrine',

'Type 1 diabetes is an autoimmune condition in which the immune system destroys insulin-producing cells in the pancreas, resulting in little or no insulin production.',

'People with type 1 diabetes require insulin to survive. The condition can develop at any age, although it commonly begins during childhood or adolescence. It is not caused simply by eating too much sugar and cannot currently be prevented through established lifestyle measures.',

ARRAY[
'Autoimmune destruction of pancreatic beta cells',
'Genetic susceptibility',
'Environmental factors that may contribute to disease development'
],

ARRAY[
'Family history of type 1 diabetes',
'Genetic susceptibility',
'Certain autoimmune conditions'
],

ARRAY[
'Increased thirst',
'Frequent urination',
'Unexplained weight loss',
'Increased hunger',
'Fatigue',
'Blurred vision',
'New bedwetting in children'
],

ARRAY[
'Vomiting',
'Abdominal pain',
'Deep or rapid breathing',
'Fruity-smelling breath',
'Severe dehydration',
'Confusion',
'Loss of consciousness'
],

ARRAY[
'Recognize symptoms early',
'Seek prompt testing when symptoms develop',
'Follow an individualized diabetes management plan',
'Attend regular medical reviews',
'Learn how to recognize and manage hypoglycaemia',
'Receive education about diabetic ketoacidosis'
],

'Treatment requires lifelong insulin replacement, glucose monitoring and education. Management may involve multiple daily injections or an insulin pump. Continuous glucose monitoring may help eligible patients. Nutrition, physical activity and sick-day planning are important parts of care.',

'Insulin is essential for people with type 1 diabetes. Different insulin formulations provide different patterns of action. Doses must be individualized according to food intake, activity, glucose measurements, illness and other factors. Insulin should never be stopped without urgent professional medical guidance.',

ARRAY[
'Diabetic ketoacidosis',
'Severe hypoglycaemia',
'Diabetic kidney disease',
'Diabetic eye disease',
'Nerve damage',
'Cardiovascular disease'
],

'high',
'urgent',
'high',

'[
{
"organization": "World Health Organization",
"title": "Diabetes Fact Sheet",
"url": "https://www.who.int/news-room/fact-sheets/detail/diabetes",
"type": "official_health_guidance"
},
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Type 1 Diabetes",
"url": "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/type-1-diabetes",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. HYPOTHYROIDISM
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
'Hypothyroidism',
'hypothyroidism',
'disease',
'endocrine',

'Hypothyroidism occurs when the thyroid gland does not produce enough thyroid hormones to meet the body''s needs.',

'Thyroid hormones help regulate metabolism, temperature, heart function and many other body processes. Low thyroid hormone levels can slow these processes. Diagnosis generally involves thyroid-stimulating hormone and free thyroxine blood tests.',

ARRAY[
'Autoimmune thyroiditis such as Hashimoto disease',
'Previous thyroid surgery',
'Radioactive iodine treatment',
'Certain medicines',
'Iodine deficiency in some populations',
'Congenital thyroid disorders'
],

ARRAY[
'Family history of thyroid disease',
'Other autoimmune conditions',
'Previous thyroid treatment',
'Increasing age',
'Pregnancy or the period after childbirth',
'Certain medication exposures'
],

ARRAY[
'Fatigue',
'Increased sensitivity to cold',
'Weight gain',
'Constipation',
'Dry skin',
'Hair changes',
'Muscle aches',
'Slow heart rate',
'Difficulty concentrating'
],

ARRAY[
'Severe confusion',
'Extreme drowsiness',
'Low body temperature',
'Very slow breathing',
'Reduced consciousness',
'Severe weakness with suspected advanced untreated disease'
],

ARRAY[
'Seek assessment for persistent symptoms',
'Attend thyroid monitoring when diagnosed',
'Use prescribed thyroid medication consistently',
'Avoid excessive iodine supplementation',
'Discuss pregnancy planning with a healthcare professional'
],

'Treatment usually involves replacing the missing thyroid hormone. Levothyroxine is commonly used. The dose is individualized and adjusted using symptoms and blood test results. Regular monitoring is important, especially during pregnancy and after medication changes.',

'Levothyroxine is a synthetic form of thyroid hormone. Absorption can be affected by food, calcium, iron and certain other medicines. Patients should follow their prescribed administration instructions and should not independently change the dose.',

ARRAY[
'High cholesterol',
'Heart-related complications',
'Infertility or menstrual disturbances',
'Pregnancy complications',
'Peripheral nerve problems',
'Myxoedema coma in rare severe untreated cases'
],

'moderate',
'soon',
'high',

'[
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Hypothyroidism",
"url": "https://www.niddk.nih.gov/health-information/endocrine-diseases/hypothyroidism",
"type": "official_medical_guidance"
},
{
"organization": "NHS",
"title": "Underactive Thyroid",
"url": "https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 4. HYPERTHYROIDISM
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
'Hyperthyroidism',
'hyperthyroidism',
'disease',
'endocrine',

'Hyperthyroidism occurs when the thyroid gland produces excessive thyroid hormones, increasing the body''s metabolic activity.',

'Excess thyroid hormones can affect the heart, nervous system, digestion and body temperature regulation. Common causes include Graves disease, thyroid nodules and thyroid inflammation. Diagnosis usually involves thyroid blood tests and sometimes imaging or antibody testing.',

ARRAY[
'Graves disease',
'Overactive thyroid nodules',
'Thyroid inflammation',
'Excessive thyroid hormone medication',
'Some iodine-containing medicines or exposures'
],

ARRAY[
'Family history of thyroid disease',
'Other autoimmune conditions',
'Female sex',
'Smoking, particularly in relation to Graves eye disease',
'Certain medication exposures'
],

ARRAY[
'Unexplained weight loss',
'Rapid heartbeat',
'Anxiety or irritability',
'Trembling hands',
'Excessive sweating',
'Heat intolerance',
'Frequent bowel movements',
'Difficulty sleeping',
'Neck swelling in some patients'
],

ARRAY[
'Very rapid heartbeat',
'Chest pain',
'Severe breathlessness',
'High fever with agitation',
'Severe vomiting or diarrhoea',
'Confusion or collapse',
'Sudden severe deterioration in someone with known hyperthyroidism'
],

ARRAY[
'Seek assessment for persistent symptoms',
'Follow thyroid monitoring recommendations',
'Take prescribed treatment consistently',
'Avoid excessive iodine supplements',
'Discuss smoking cessation with a healthcare professional'
],

'Treatment depends on the underlying cause, severity and individual circumstances. Options may include antithyroid medicines, radioactive iodine treatment or thyroid surgery. Some patients also need treatment to control symptoms such as a rapid heartbeat. Specialist assessment is important.',

'Antithyroid medicines such as carbimazole or methimazole may be prescribed. Propylthiouracil is used in selected circumstances. These medicines can rarely cause serious adverse effects, including liver injury or dangerously low white blood cell counts. Fever, sore throat or jaundice during treatment requires prompt medical advice. Pregnancy requires specialist treatment planning.',

ARRAY[
'Atrial fibrillation',
'Heart failure',
'Osteoporosis',
'Eye complications in Graves disease',
'Pregnancy complications',
'Thyroid storm'
],

'high',
'urgent',
'high',

'[
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Hyperthyroidism",
"url": "https://www.niddk.nih.gov/health-information/endocrine-diseases/hyperthyroidism",
"type": "official_medical_guidance"
},
{
"organization": "NHS",
"title": "Overactive Thyroid",
"url": "https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 08
-- =====================================================

-- Four endocrine disease records created.
-- All records remain drafts and unpublished.
-- =====================================================
