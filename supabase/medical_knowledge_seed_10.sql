-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 10: SKIN AND DERMATOLOGICAL CONDITIONS
-- All records are drafts and unpublished.
-- Professional medical review required.
-- =====================================================

-- =====================================================
-- 1. ACNE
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
'Acne',
'acne',
'disease',
'skin',

'Acne is a common skin condition that develops when hair follicles become blocked with oil and dead skin cells.',

'Acne commonly affects the face, chest, shoulders and back. It can produce blackheads, whiteheads, inflammatory pimples and deeper nodules. Hormonal changes and inflammation contribute to its development. Acne is not caused by poor personal hygiene.',

ARRAY[
'Excess sebum production',
'Blocked hair follicles',
'Inflammation',
'Changes in skin bacteria',
'Hormonal influences'
],

ARRAY[
'Puberty and hormonal changes',
'Family history of acne',
'Certain medicines',
'Some cosmetics and skin products',
'Friction or pressure on affected skin'
],

ARRAY[
'Blackheads',
'Whiteheads',
'Red inflamed pimples',
'Pus-filled spots',
'Deep painful nodules',
'Oily skin',
'Post-inflammatory dark marks'
],

ARRAY[
'Severe painful nodules or cysts',
'Rapidly worsening inflammation',
'Scarring',
'Significant emotional distress',
'Sudden severe acne-like eruption after starting a medicine'
],

ARRAY[
'Use gentle skin cleansing',
'Choose non-comedogenic skin products',
'Avoid repeatedly squeezing or picking spots',
'Use suitable sun protection',
'Seek early care for severe or scarring acne'
],

'Treatment depends on severity and may include topical treatments, oral medicines or specialist dermatology care. Improvement often takes several weeks. Severe acne may require prescription treatment. Treatment choices should consider pregnancy possibility and individual medical history.',

'Topical options include benzoyl peroxide, topical retinoids and azelaic acid. Selected patients may require topical or oral antibiotics in combination with other treatments. Oral isotretinoin requires specialist supervision and strict pregnancy prevention precautions because it can cause severe birth defects.',

ARRAY[
'Permanent acne scars',
'Post-inflammatory hyperpigmentation',
'Emotional distress',
'Reduced self-confidence'
],

'moderate',
'routine',
'high',

'[
{
"organization": "NHS",
"title": "Acne",
"url": "https://www.nhs.uk/conditions/acne/",
"type": "clinical_health_guidance"
},
{
"organization": "American Academy of Dermatology",
"title": "Acne",
"url": "https://www.aad.org/public/diseases/acne",
"type": "dermatology_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. ATOPIC DERMATITIS (ECZEMA)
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
'Atopic Dermatitis (Eczema)',
'atopic-dermatitis-eczema',
'disease',
'skin',

'Atopic dermatitis is a chronic inflammatory skin condition that causes dry, itchy and irritated skin.',

'Eczema often begins during childhood but can affect people of any age. It is associated with impaired skin-barrier function and immune-system activity. Symptoms may come and go in flare-ups. Eczema is not contagious.',

ARRAY[
'Impaired skin-barrier function',
'Immune-system inflammation',
'Genetic susceptibility',
'Environmental triggers'
],

ARRAY[
'Family history of eczema',
'Asthma or allergic rhinitis',
'Exposure to irritating soaps or detergents',
'Dry weather',
'Sweating and heat',
'Individual allergen sensitivity'
],

ARRAY[
'Persistent itching',
'Dry or scaly skin',
'Red or darker inflamed patches',
'Cracked skin',
'Thickened skin from repeated scratching',
'Sleep disturbance'
],

ARRAY[
'Painful rapidly worsening skin inflammation',
'Pus or yellow crusting',
'Fever with suspected skin infection',
'Clusters of painful blisters or punched-out skin sores',
'Rapidly spreading painful rash'
],

ARRAY[
'Moisturize regularly',
'Use gentle fragrance-free cleansers',
'Avoid identified personal triggers',
'Use lukewarm rather than very hot water',
'Wear comfortable non-irritating clothing',
'Follow an individualized eczema care plan'
],

'Treatment focuses on restoring the skin barrier, controlling inflammation and preventing infections. Regular emollient use is important. Persistent or severe eczema may require prescription topical treatments or specialist assessment.',

'Medicines may include topical corticosteroids of appropriate strength and duration, topical calcineurin inhibitors or other specialist treatments. Antihistamines do not routinely treat the underlying skin inflammation, although selected patients may receive them for specific symptoms. Treatment should be individualized, particularly in children.',

ARRAY[
'Bacterial skin infections',
'Viral skin infections including eczema herpeticum',
'Sleep disturbance',
'Skin thickening and discoloration',
'Anxiety and reduced quality of life'
],

'moderate',
'soon',
'high',

'[
{
"organization": "NHS",
"title": "Atopic Eczema",
"url": "https://www.nhs.uk/conditions/atopic-eczema/",
"type": "clinical_health_guidance"
},
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Atopic Dermatitis",
"url": "https://www.niams.nih.gov/health-topics/atopic-dermatitis",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. PSORIASIS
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
'Psoriasis',
'psoriasis',
'disease',
'skin',

'Psoriasis is a chronic immune-mediated inflammatory condition that causes skin cells to build up faster than normal.',

'Psoriasis can cause raised, inflamed patches with scales. It commonly affects the elbows, knees, scalp and lower back, although it can occur anywhere. It is not contagious. Some people also develop inflammation of the joints known as psoriatic arthritis.',

ARRAY[
'Immune-system dysregulation',
'Genetic susceptibility',
'Inflammatory processes affecting skin-cell turnover'
],

ARRAY[
'Family history of psoriasis',
'Certain infections',
'Skin injury',
'Smoking',
'Heavy alcohol consumption',
'Obesity',
'Psychological stress',
'Some medicines'
],

ARRAY[
'Raised inflamed skin patches',
'White or silvery scales on some skin tones',
'Itching',
'Cracked or bleeding skin',
'Nail pitting or thickening',
'Joint pain in people with psoriatic arthritis'
],

ARRAY[
'Widespread skin redness with fever or severe illness',
'Pus-filled widespread skin lesions',
'Sudden severe joint swelling',
'Severe joint pain with reduced movement',
'Rapidly worsening generalized skin inflammation'
],

ARRAY[
'Avoid known personal flare triggers',
'Protect skin from injury',
'Avoid smoking',
'Maintain a healthy lifestyle',
'Seek assessment for persistent joint symptoms',
'Follow prescribed treatment plans'
],

'There is no universal cure, but many treatments control symptoms. Options include moisturizers, topical medicines, phototherapy and systemic medicines. Treatment depends on disease severity, affected body areas, joint involvement and individual circumstances.',

'Treatment may include topical corticosteroids, vitamin D analogues, selected retinoids, phototherapy, methotrexate, ciclosporin or biologic medicines. Systemic treatments require appropriate screening and monitoring by qualified clinicians.',

ARRAY[
'Psoriatic arthritis',
'Cardiovascular disease associations',
'Metabolic syndrome',
'Depression and anxiety',
'Skin infections',
'Reduced quality of life'
],

'moderate',
'soon',
'high',

'[
{
"organization": "NHS",
"title": "Psoriasis",
"url": "https://www.nhs.uk/conditions/psoriasis/",
"type": "clinical_health_guidance"
},
{
"organization": "National Institute of Arthritis and Musculoskeletal and Skin Diseases",
"title": "Psoriasis",
"url": "https://www.niams.nih.gov/health-topics/psoriasis",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 4. FUNGAL SKIN INFECTIONS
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
'Fungal Skin Infections',
'fungal-skin-infections',
'disease',
'skin',

'Fungal skin infections are caused by fungi that grow on the skin, scalp, nails or other body surfaces.',

'Common fungal infections include ringworm, athlete''s foot, jock itch and some yeast-related skin infections. Ringworm is caused by fungi, not worms. Some infections spread through direct contact, contaminated objects or infected animals.',

ARRAY[
'Dermatophyte fungi',
'Yeast organisms such as Candida',
'Other disease-causing fungi'
],

ARRAY[
'Warm and humid environments',
'Excessive sweating',
'Shared towels or clothing',
'Walking barefoot in communal wet areas',
'Close contact with infected people or animals',
'Diabetes',
'Weakened immune function'
],

ARRAY[
'Itchy skin',
'Ring-shaped or spreading patches',
'Scaling or peeling',
'Cracked skin between toes',
'Red or darker irritated areas',
'Scalp scaling or hair loss in some infections',
'Nail thickening or discoloration'
],

ARRAY[
'Painful rapidly spreading redness',
'Fever with suspected skin infection',
'Severe swelling or pus',
'Scalp infection with swelling or pus',
'Worsening infection in a person with reduced immune function'
],

ARRAY[
'Keep skin clean and dry',
'Change damp clothing promptly',
'Avoid sharing towels and personal grooming tools',
'Wear suitable footwear in communal wet areas',
'Keep feet dry',
'Seek veterinary advice for infected household animals',
'Avoid unnecessary use of steroid creams on undiagnosed rashes'
],

'Treatment depends on the affected body area and the type of fungus. Many limited skin infections respond to topical antifungal treatment. Scalp and nail infections often require prescription oral treatment and professional assessment. Diagnosis may involve skin scrapings or other tests.',

'Topical antifungals may include terbinafine, clotrimazole or miconazole. Oral antifungals may be needed for selected scalp or nail infections. Oral treatment requires assessment of interactions, liver health and other safety considerations. Steroid-only creams can mask or worsen some fungal infections.',

ARRAY[
'Spread to other body areas',
'Secondary bacterial infection',
'Persistent or recurrent infection',
'Scarring or hair loss after severe scalp infection',
'Nail damage'
],

'moderate',
'soon',
'high',

'[
{
"organization": "Centers for Disease Control and Prevention",
"title": "About Ringworm",
"url": "https://www.cdc.gov/ringworm/about/",
"type": "official_health_guidance"
},
{
"organization": "NHS",
"title": "Fungal Skin Infections",
"url": "https://www.nhs.uk/conditions/fungal-skin-infection/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 10
-- FOUR SKIN CONDITIONS ADDED AS DRAFTS
-- NOT APPROVED OR PUBLISHED
-- =====================================================
