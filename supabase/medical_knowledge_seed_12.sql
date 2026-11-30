-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 12: BONE, JOINT AND MUSCULAR CONDITIONS
-- All records are drafts and unpublished.
-- Professional medical review required.
-- =====================================================

-- =====================================================
-- 1. OSTEOARTHRITIS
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
'Osteoarthritis',
'osteoarthritis',
'disease',
'musculoskeletal',

'Osteoarthritis is a joint condition involving changes to cartilage and other joint tissues, often causing pain, stiffness and reduced movement.',

'Osteoarthritis commonly affects the knees, hips, hands and spine. It develops through complex changes involving cartilage, bone, joint lining and surrounding tissues. Symptoms may progress over time and vary between individuals.',

ARRAY[
'Age-related joint tissue changes',
'Previous joint injury',
'Changes in cartilage and underlying bone',
'Complex biological and mechanical joint factors'
],

ARRAY[
'Increasing age',
'Previous joint injury',
'Overweight or obesity',
'Family history',
'Repetitive joint loading',
'Certain joint abnormalities'
],

ARRAY[
'Joint pain during or after movement',
'Joint stiffness after rest',
'Reduced range of movement',
'Joint swelling',
'Grinding or clicking sensations',
'Difficulty performing everyday activities'
],

ARRAY[
'Sudden severe joint swelling',
'A hot red joint with fever',
'Inability to bear weight after injury',
'Sudden severe pain',
'Rapidly worsening joint symptoms'
],

ARRAY[
'Maintain regular suitable physical activity',
'Maintain a healthy body weight where possible',
'Protect joints from avoidable injuries',
'Strengthen muscles supporting affected joints',
'Seek early assessment for persistent joint pain'
],

'Management may include therapeutic exercise, physiotherapy, weight management where appropriate, pain management and assistive devices. Joint replacement surgery may be considered when severe symptoms substantially affect quality of life despite appropriate nonsurgical treatment.',

'Depending on the patient, treatment may include topical NSAIDs, selected oral pain medicines or other clinician-directed options. Oral NSAIDs require consideration of kidney, stomach and cardiovascular risks. Medicines should be selected individually.',

ARRAY[
'Chronic pain',
'Reduced mobility',
'Muscle weakness',
'Sleep disturbance',
'Reduced independence',
'Emotional distress'
],

'moderate',
'soon',
'high',

'[
{
"organization": "NHS",
"title": "Osteoarthritis",
"url": "https://www.nhs.uk/conditions/osteoarthritis/",
"type": "clinical_health_guidance"
},
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Osteoarthritis",
"url": "https://www.niams.nih.gov/health-topics/osteoarthritis",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. RHEUMATOID ARTHRITIS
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
'Rheumatoid Arthritis',
'rheumatoid-arthritis',
'disease',
'musculoskeletal',

'Rheumatoid arthritis is a chronic autoimmune disease that causes inflammation of the joints and may affect other organs.',

'The immune system mistakenly attacks tissues around joints, causing inflammation, pain and swelling. It often affects joints symmetrically, particularly in the hands and feet. Early diagnosis and treatment can reduce joint damage.',

ARRAY[
'Autoimmune inflammation',
'Genetic susceptibility',
'Environmental influences',
'Complex interactions between immune and inflammatory processes'
],

ARRAY[
'Family history',
'Smoking',
'Female sex',
'Certain genetic factors',
'Some environmental exposures'
],

ARRAY[
'Painful swollen joints',
'Morning joint stiffness',
'Warm joints',
'Fatigue',
'Reduced grip strength',
'Symptoms often affecting both sides of the body'
],

ARRAY[
'A hot swollen joint with fever',
'Sudden severe deterioration',
'Chest pain or difficulty breathing',
'New neurological symptoms',
'Severe medication reactions'
],

ARRAY[
'Avoid smoking',
'Seek early assessment for persistent joint swelling',
'Follow prescribed treatment',
'Attend regular disease-monitoring appointments',
'Maintain suitable physical activity'
],

'Treatment aims to control inflammation, prevent joint damage and preserve function. Disease-modifying antirheumatic drugs are central to treatment. Physiotherapy, occupational therapy and specialist monitoring are also important.',

'Medicines may include methotrexate, hydroxychloroquine, sulfasalazine, leflunomide and selected biologic or targeted synthetic medicines. Some require blood monitoring and infection screening. Medication selection and dose must be managed by a qualified clinician.',

ARRAY[
'Permanent joint damage',
'Reduced mobility',
'Rheumatoid nodules',
'Anaemia',
'Lung inflammation or disease',
'Increased cardiovascular risk',
'Osteoporosis'
],

'high',
'soon',
'high',

'[
{
"organization": "NHS",
"title": "Rheumatoid Arthritis",
"url": "https://www.nhs.uk/conditions/rheumatoid-arthritis/",
"type": "clinical_health_guidance"
},
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Rheumatoid Arthritis",
"url": "https://www.niams.nih.gov/health-topics/rheumatoid-arthritis",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. OSTEOPOROSIS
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
'Osteoporosis',
'osteoporosis',
'disease',
'musculoskeletal',

'Osteoporosis is a condition in which bones become less dense and structurally weaker, increasing the risk of fractures.',

'Osteoporosis often develops without symptoms until a fracture occurs. It can affect the spine, hip, wrist and other bones. Assessment may involve fracture-risk evaluation and bone mineral density testing using a DXA scan.',

ARRAY[
'Reduced bone formation',
'Increased bone breakdown',
'Hormonal changes',
'Genetic influences',
'Certain medical conditions and medicines'
],

ARRAY[
'Increasing age',
'Menopause',
'Family history of osteoporosis',
'Low body weight',
'Low calcium or vitamin D intake',
'Smoking',
'Excessive alcohol consumption',
'Long-term corticosteroid use',
'Certain endocrine conditions'
],

ARRAY[
'Often no early symptoms',
'Fractures after minor falls',
'Loss of height over time',
'Persistent back pain associated with vertebral fractures',
'Stooped posture'
],

ARRAY[
'Sudden severe back pain',
'Suspected hip fracture',
'Inability to stand or walk after a fall',
'Severe pain following minor trauma',
'New significant spinal pain with height loss'
],

ARRAY[
'Participate in suitable weight-bearing and resistance exercise',
'Consume adequate calcium through diet where possible',
'Maintain appropriate vitamin D levels',
'Avoid smoking',
'Limit excessive alcohol consumption',
'Assess fall risks',
'Review long-term corticosteroid treatment with a clinician'
],

'Management includes fracture-risk assessment, nutrition, suitable exercise, fall prevention and medication when indicated. Treatment decisions depend on fracture history, bone density, age and other risk factors.',

'Medicines may include bisphosphonates, denosumab, selective estrogen receptor modulators or bone-forming treatments for selected patients. These medicines have specific risks and monitoring requirements. Denosumab should not be stopped or delayed without a clinician-directed transition plan.',

ARRAY[
'Hip fractures',
'Vertebral fractures',
'Wrist fractures',
'Chronic pain',
'Reduced mobility',
'Loss of independence'
],

'high',
'soon',
'high',

'[
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Osteoporosis",
"url": "https://www.niams.nih.gov/health-topics/osteoporosis",
"type": "official_medical_guidance"
},
{
"organization": "NHS",
"title": "Osteoporosis",
"url": "https://www.nhs.uk/conditions/osteoporosis/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 4. GOUT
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
'Gout',
'gout',
'disease',
'musculoskeletal',

'Gout is an inflammatory form of arthritis caused by the formation of urate crystals in joints and surrounding tissues.',

'Gout occurs when uric acid levels remain high enough for crystals to form. Attacks often begin suddenly, commonly affecting the big toe, ankle or knee. A hot swollen joint can also be caused by a serious infection, so new attacks require appropriate assessment.',

ARRAY[
'Urate crystal deposition',
'Reduced kidney elimination of uric acid',
'Increased uric acid production in some individuals'
],

ARRAY[
'Previous gout attacks',
'Chronic kidney disease',
'Family history',
'Obesity',
'High blood pressure',
'Certain medicines such as some diuretics',
'Excessive alcohol consumption',
'Dietary factors'
],

ARRAY[
'Sudden severe joint pain',
'Red or discoloured swollen joint',
'Warmth around the joint',
'Extreme tenderness',
'Reduced joint movement',
'Attacks that may recur after symptom-free periods'
],

ARRAY[
'Fever with a hot swollen joint',
'First episode of unexplained acute joint inflammation',
'Inability to bear weight',
'Rapidly worsening joint swelling',
'Severe illness or suspected joint infection'
],

ARRAY[
'Maintain suitable hydration',
'Maintain a healthy body weight where possible',
'Limit excessive alcohol consumption',
'Discuss dietary changes with a healthcare professional',
'Review medicines that may affect uric acid',
'Attend monitoring if diagnosed'
],

'Acute attacks are treated with appropriate anti-inflammatory therapy. Long-term urate-lowering treatment may be recommended for people with recurrent attacks, tophi or selected complications. Treatment should be individualized and monitored.',

'Medicines used for acute attacks may include NSAIDs, colchicine or corticosteroids when appropriate. Allopurinol or febuxostat may be prescribed for long-term urate lowering in selected patients. Kidney function, other medicines and cardiovascular history may influence treatment choices.',

ARRAY[
'Recurrent painful attacks',
'Tophi under the skin',
'Chronic joint damage',
'Kidney stones',
'Reduced joint function',
'Associated kidney disease'
],

'moderate',
'urgent',
'high',

'[
{
"organization": "NHS",
"title": "Gout",
"url": "https://www.nhs.uk/conditions/gout/",
"type": "clinical_health_guidance"
},
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Gout",
"url": "https://www.niams.nih.gov/health-topics/gout",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 12
-- FOUR MUSCULOSKELETAL CONDITIONS
-- ALL RECORDS REMAIN UNPUBLISHED
-- =====================================================
