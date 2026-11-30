-- =====================================================
-- MEDNEXA AI
-- MEDICAL KNOWLEDGE DATABASE
-- BATCH 11: EYE AND VISION CONDITIONS
-- All records are drafts and unpublished.
-- Professional medical review required.
-- =====================================================

-- =====================================================
-- 1. CATARACTS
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
'Cataracts',
'cataracts',
'disease',
'eyes',

'Cataracts occur when the normally clear lens inside the eye becomes cloudy, causing blurred or reduced vision.',

'Cataracts commonly develop gradually with age but can also occur after eye injuries, certain diseases, medication exposure or from birth. They may affect one or both eyes. An eye examination is needed to confirm the diagnosis.',

ARRAY[
'Age-related changes in the eye lens',
'Eye injury',
'Certain medical conditions',
'Congenital or inherited conditions',
'Some medication exposures'
],

ARRAY[
'Increasing age',
'Diabetes',
'Smoking',
'Excessive ultraviolet exposure',
'Long-term corticosteroid use',
'Previous eye injury or surgery',
'Family history'
],

ARRAY[
'Cloudy or blurred vision',
'Difficulty seeing at night',
'Sensitivity to bright light',
'Glare around lights',
'Faded or yellowed colours',
'Frequent changes in glasses prescription',
'Double vision in one eye'
],

ARRAY[
'Sudden loss of vision',
'Sudden severe eye pain',
'New flashes or many floaters',
'A curtain-like shadow across vision',
'Sudden visual changes with severe headache'
],

ARRAY[
'Avoid smoking',
'Protect eyes from excessive ultraviolet exposure',
'Manage diabetes',
'Attend recommended eye examinations',
'Use protective eyewear when appropriate'
],

'Early cataracts may be managed with updated glasses and improved lighting. Surgery is the established treatment when cataracts significantly interfere with daily activities. Surgery involves removing the cloudy lens and usually replacing it with an artificial intraocular lens.',

'There is no established eye drop or tablet proven to reverse age-related cataracts. Medicines may be required for other eye conditions before or after surgery. Treatment decisions should be made with an eye specialist.',

ARRAY[
'Progressive visual impairment',
'Difficulty driving or reading',
'Falls and injuries due to poor vision',
'Severe visual disability if untreated',
'Rare complications from advanced cataracts'
],

'moderate',
'soon',
'high',

'[
{
"organization": "National Eye Institute",
"title": "Cataracts",
"url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/cataracts",
"type": "official_eye_health_guidance"
},
{
"organization": "NHS",
"title": "Cataracts",
"url": "https://www.nhs.uk/conditions/cataracts/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 2. GLAUCOMA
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
'Glaucoma',
'glaucoma',
'disease',
'eyes',

'Glaucoma is a group of eye diseases that damage the optic nerve and can cause permanent vision loss.',

'Glaucoma is often associated with increased pressure inside the eye, although it can also occur when measured eye pressure is within the normal range. The most common form develops gradually without noticeable early symptoms. Diagnosis requires professional eye examination and appropriate testing.',

ARRAY[
'Damage to the optic nerve',
'Impaired drainage of fluid from the eye in some forms',
'Factors affecting optic nerve blood supply and susceptibility'
],

ARRAY[
'Increasing age',
'Family history of glaucoma',
'Elevated eye pressure',
'Certain ethnic and population-related risk factors',
'Thin corneas',
'Previous eye injury',
'Long-term corticosteroid exposure'
],

ARRAY[
'Gradual loss of peripheral vision',
'Difficulty noticing objects at the sides',
'Tunnel vision in advanced disease',
'Often no early symptoms in open-angle glaucoma'
],

ARRAY[
'Sudden severe eye pain',
'Red eye with blurred vision',
'Halos around lights',
'Severe headache',
'Nausea or vomiting with eye pain',
'Sudden reduction in vision'
],

ARRAY[
'Attend regular comprehensive eye examinations',
'Follow prescribed glaucoma treatment',
'Inform clinicians about family history',
'Attend monitoring appointments',
'Avoid stopping prescribed eye drops without medical advice'
],

'Treatment aims to slow or prevent further optic nerve damage. Options include prescription eye drops, laser procedures and surgery. Existing optic nerve damage and lost vision are generally not reversible, making early detection important.',

'Prescription medicines may include prostaglandin analogues, beta blockers, carbonic anhydrase inhibitors and other pressure-lowering eye drops. The correct medicine depends on the glaucoma type and patient health. Some eye drops have important contraindications and side effects.',

ARRAY[
'Permanent peripheral vision loss',
'Progressive visual field loss',
'Severe visual impairment',
'Blindness if inadequately treated'
],

'high',
'soon',
'high',

'[
{
"organization": "National Eye Institute",
"title": "Glaucoma",
"url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/glaucoma",
"type": "official_eye_health_guidance"
},
{
"organization": "NHS",
"title": "Glaucoma",
"url": "https://www.nhs.uk/conditions/glaucoma/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 3. CONJUNCTIVITIS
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
'Conjunctivitis (Pink Eye)',
'conjunctivitis',
'disease',
'eyes',

'Conjunctivitis is inflammation of the conjunctiva, the thin membrane covering the white part of the eye and inner eyelids.',

'Conjunctivitis can be caused by viruses, bacteria, allergens or irritants. Symptoms and treatment depend on the underlying cause. Some infectious forms spread easily through close contact or contaminated hands and objects.',

ARRAY[
'Viral infections',
'Bacterial infections',
'Allergic reactions',
'Chemical or environmental irritation'
],

ARRAY[
'Contact with infected individuals',
'Poor hand hygiene',
'Seasonal allergies',
'Exposure to irritants',
'Sharing contaminated personal items'
],

ARRAY[
'Eye redness',
'Watery discharge',
'Sticky or pus-like discharge',
'Itching',
'Gritty sensation',
'Swollen eyelids',
'Crusting around the eyelids'
],

ARRAY[
'Eye pain',
'Sensitivity to light',
'Blurred vision that does not clear after wiping discharge',
'Very intense redness',
'Symptoms in a newborn',
'Red eye in a contact lens wearer with pain'
],

ARRAY[
'Wash hands regularly',
'Avoid rubbing the eyes',
'Do not share towels or eye cosmetics',
'Clean discharge gently',
'Avoid contact lenses during active infection',
'Follow appropriate infection-control advice'
],

'Treatment depends on the cause. Many viral cases improve without specific medication. Allergic conjunctivitis may improve with allergen avoidance and suitable allergy treatment. Bacterial cases may sometimes require prescription antibiotic eye drops. Severe pain, light sensitivity or visual changes require urgent assessment because other eye diseases may resemble conjunctivitis.',

'Lubricating eye drops may relieve irritation. Antihistamine or mast-cell stabilizer eye drops may help allergic conjunctivitis. Antibiotic eye drops are appropriate only in selected bacterial cases. Steroid eye drops should not be used without specialist supervision.',

ARRAY[
'Spread of infection to other people',
'Persistent irritation',
'Corneal involvement in some infections',
'Rare visual complications depending on the cause'
],

'low',
'soon',
'high',

'[
{
"organization": "National Eye Institute",
"title": "Conjunctivitis",
"url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/conjunctivitis",
"type": "official_eye_health_guidance"
},
{
"organization": "NHS",
"title": "Conjunctivitis",
"url": "https://www.nhs.uk/conditions/conjunctivitis/",
"type": "clinical_health_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- 4. DIABETIC RETINOPATHY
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
'Diabetic Retinopathy',
'diabetic-retinopathy',
'disease',
'eyes',

'Diabetic retinopathy is an eye complication of diabetes in which prolonged high blood glucose damages blood vessels in the retina.',

'The retina is the light-sensitive tissue at the back of the eye. Diabetic retinopathy may progress without noticeable symptoms during its early stages. Regular retinal screening is important for people with diabetes, even when their vision seems normal.',

ARRAY[
'Damage to retinal blood vessels associated with diabetes',
'Long-term exposure to elevated blood glucose',
'Changes in retinal circulation and vascular integrity'
],

ARRAY[
'Long duration of diabetes',
'Poorly controlled blood glucose',
'High blood pressure',
'Abnormal cholesterol levels',
'Pregnancy in someone with diabetes',
'Kidney disease'
],

ARRAY[
'Blurred vision',
'Dark spots or floaters',
'Difficulty seeing at night',
'Fluctuating vision',
'Reduced colour perception',
'May have no early symptoms'
],

ARRAY[
'Sudden loss of vision',
'A sudden increase in floaters',
'Flashes of light',
'A curtain-like shadow across vision',
'Sudden severe visual deterioration'
],

ARRAY[
'Maintain individualized blood glucose targets',
'Manage blood pressure and cholesterol',
'Attend regular diabetic retinal screening',
'Avoid smoking',
'Attend eye specialist appointments',
'Follow diabetes management recommendations'
],

'Treatment depends on the stage and severity. Early disease may require monitoring and improved management of diabetes and cardiovascular risk factors. Advanced disease may require retinal laser treatment, intravitreal injections or surgery. Prompt ophthalmology assessment is important when sight-threatening changes are suspected.',

'Specialists may use intravitreal anti-VEGF medicines for certain forms of diabetic eye disease. Corticosteroid injections or implants may be considered in selected cases. Treatment choice depends on retinal findings and individual risks.',

ARRAY[
'Diabetic macular oedema',
'Vitreous haemorrhage',
'Retinal detachment',
'Neovascular glaucoma',
'Permanent visual impairment',
'Blindness'
],

'high',
'soon',
'high',

'[
{
"organization": "National Eye Institute",
"title": "Diabetic Retinopathy",
"url": "https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/diabetic-retinopathy",
"type": "official_eye_health_guidance"
},
{
"organization": "National Institute of Diabetes and Digestive and Kidney Diseases",
"title": "Diabetic Eye Disease",
"url": "https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/diabetic-eye-disease",
"type": "official_medical_guidance"
}
]'::jsonb,

'draft',
false
)
ON CONFLICT (slug) DO NOTHING;

-- =====================================================
-- END OF BATCH 11
-- FOUR EYE AND VISION CONDITIONS
-- ALL RECORDS REMAIN UNPUBLISHED
-- =====================================================
