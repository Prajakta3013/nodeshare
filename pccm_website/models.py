
# Create your models here.
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    pass

class patient_info(models.Model):
    File_No=models.PositiveIntegerField(blank=False,null=False,unique=True)
    Patient_Name=models.CharField(max_length=50)
    Next_Appointment_Date=models.DateField(auto_now=False, auto_now_add=False)
    Last_Visit_Date=models.DateField(auto_now=False, auto_now_add=False)
    Contact_No=models.PositiveIntegerField(blank=False,null=False,unique=True)

class PatientBasicInfo(models.Model):
    GENDER_CHOICES = [
        ('M', 'Male'),
        ('F', 'Female'),
        ('T', 'Third Gender'),
    ]

    BLOOD_GROUP_CHOICES = [
        ('A+', 'A+'),
        ('A-', 'A-'),
        ('B+', 'B+'),
        ('B-', 'B-'),
        ('O+', 'O+'),
        ('O-', 'O-'),
        ('AB+', 'AB+'),
        ('AB-', 'AB-'),
    ]

    first_name = models.CharField(max_length=1000, blank=True)
    middle_name = models.CharField(max_length=1000, blank=True)
    last_name = models.CharField(max_length=1000, blank=True)
    full_name = models.CharField(max_length=200)

    date_of_birth = models.DateField(null=True, blank=True)
    estimated_dob = models.BooleanField(default=False)

    age_years = models.PositiveIntegerField(null=True, blank=True)
    age_months = models.PositiveIntegerField(null=True, blank=True)
    age_days = models.PositiveIntegerField(null=True, blank=True)

    gender = models.CharField(max_length=1, choices=GENDER_CHOICES)
    blood_group = models.CharField(max_length=3, choices=BLOOD_GROUP_CHOICES, blank=True, null=True)
    religion = models.CharField(max_length=1000, blank=True)

    education = models.CharField(max_length=150, blank=True)
    occupation = models.CharField(max_length=150, blank=True)

    # ----- Contact Details -----
    mobile_number = models.BigIntegerField(blank=True,null=True)
    email = models.EmailField(blank=True,null=True)
    id_proof = models.CharField(max_length=1000, blank=True,null=True)
    id_number = models.CharField(blank=True,null=True)

    # ----- Emergency Contact -----
    emergency_contact_person = models.CharField(max_length=150,null=True,blank=True)
    emergency_relation = models.CharField(max_length=1000, blank=True,null=True)
    emergency_mobile_number = models.CharField(max_length=15,null=True,blank=True)
    emergency_landline_number = models.CharField(max_length=15,blank=True,null=True)

    # ----- Permanent Address -----
    permanent_address = models.TextField(null=True,blank=True)
    permanent_city = models.CharField(max_length=1000,null=True,blank=True)
    permanent_pincode = models.CharField(max_length=10,null=True,blank=True)
    permanent_state_ut = models.CharField(max_length=1000,null=True,blank=True)

    # ----- Current Address -----
    is_current_same_as_permanent = models.BooleanField(default=False,null=True,blank=True)
    current_address = models.TextField(blank=True,null=True)
    current_city = models.CharField(max_length=1000, blank=True,null=True)
    current_pincode = models.CharField(max_length=10, blank=True,null=True)
    current_state_ut = models.CharField(max_length=1000, blank=True,null=True)

    # Registration ID & Associated Details
    patient_id = models.BigAutoField(primary_key=True)
    file_number = models.CharField(max_length=50, blank=True)
    team = models.CharField(max_length=1000, blank=True)
    primary_consultant = models.CharField(max_length=1000, blank=True)
    patient_type = models.CharField(max_length=50, blank=True)
    date_of_registration = models.DateField(null=True, blank=True)
    referral_source = models.CharField(max_length=150, blank=True)
    jehangir_id = models.CharField(max_length=50, blank=True)

class Visit(models.Model):
    Visit_type= [
        ('A', 'A'),
        ('B', 'A'),
        ('C', 'C'),
    ]
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    visit_date = models.DateField(null=True, blank=True)
    visit_type = models.CharField(max_length=255,choices=Visit_type,null=True, blank=True)
    investigation_intervention_advised1 = models.CharField(max_length=255, null=True, blank=True)
    date_investigation_intervention_done1 = models.DateField(null=True, blank=True)
    investigation_intervention_advised2 = models.CharField(max_length=255, null=True, blank=True)
    date_investigation_intervention_done2 = models.DateField(null=True, blank=True)
    investigation_intervention_advised3 = models.CharField(max_length=255, null=True, blank=True)
    date_investigation_intervention_done3 = models.DateField(null=True, blank=True)
    notes = models.TextField(null=True, blank=True)
    next_visit_date = models.DateField(null=True, blank=True)

    def serialize(self):
        return {
            "id": self.id,
            "visit_date":self.visit_date.strftime("%b %d %Y, %I:%M %p"),
            "visit_type": self.visit_type,
            "TypeofInvestigation":self.investigation_intervention_advised1,
            "DateofInvestigation":self.date_investigation_intervention_done1,
            "Notes":self.notes,
            "NextVisitDate":self.next_visit_date.strftime("%b %d %Y, %I:%M %p")
        }

class patientinformationhistory(models.Model):
    INCOME_CHOICES = [
        ('0-2.5', '0–2.5 Lakhs'),
        ('2.5-5', '2.5–5 Lakhs'),
        ('5-10', '5–10 Lakhs'),
        ('>10', '>10 Lakhs'),
    ]
    YES_NO_CHOICES = [
        ('yes', 'Yes'),
        ('no', 'No'),
        ('data_not_available', 'Data not available'),
        ('not_applicable', 'Not applicable'),
    ]

    DIET_CHOICES = [
        ('vegetarian', 'Vegetarian'),
        ('non_vegetarian', 'Non-Vegetarian'),
        ('ovo_vegetarian', 'Ovo-Vegetarian'),
        ('other', 'Other'),
    ]

    TOBACCO_EXPOSURE_CHOICES = [
        ('home', 'Home'),
        ('work', 'Work'),
        ('commute', 'Commute'),
        ('social', 'Social'),
        ('none','None'),
    ]

    TOBACCO_TYPE_CHOICES = [
        ('cigarette', 'Cigarette'),
        ('beedi', 'Beedi'),
        ('gutkha', 'Gutkha'),
        ('hookah', 'Hookah'),
        ('patch', 'Patch'),
        ('other', 'Other'),
        ('none','None'),
    ]
    DETECTION_CHOICES = [
        ('Self', 'Self'),
        ('Physician', 'Physician'),
        ('Screening Camp', 'Screening Camp'),
        ('none','None'),
    ]

    TREATMENT_CHOICES = [
    ('surgery', 'Surgery'),
    ('radiation', 'Radiation'),
    ('chemotherapy', 'Chemotherapy'),
    ('hormone', 'Hormone'),
    ('alternative', 'Alternative Therapy'),
    ('home_remedies', 'Home Remedies'),      
    ]

    CLINICAL_SIGNS_CHOICES = [
        ('pain', 'Pain or tenderness'),
        ('lumps', 'Lumps'),
        ('discharge', 'Nipple Discharge'),
        ('retraction', 'Nipple Retraction'),
        ('dimpling', 'Dimpling'),
        ('discolouration', 'Discolouration'),
        ('ulceration', 'Ulceration'),
        ('eczema', 'Eczema'),
    ]
    DIET_PREFERENCE_CHOICES = [
    ('vegetarian', 'Vegetarian'),
    ('non_vegetarian', 'Non-Vegetarian'),
    ('ovo_vegetarian', 'Ovo-Vegetarian'),
    ('other', 'Other'),
]
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    height = models.DecimalField(max_digits=5, decimal_places=2,null=True, blank=True)  # e.g. 170.50 cm
    weight = models.DecimalField(max_digits=5, decimal_places=2,null=True, blank=True)  # e.g. 65.25 kg
    bmi = models.DecimalField(max_digits=5, decimal_places=2,null=True, blank=True)
    annual_household_income = models.CharField(max_length=100,choices=INCOME_CHOICES,null=True, blank=True)
    supplement_taken = models.BooleanField() 
    supplement_type = models.CharField(max_length=255, blank=True, null=True)
    supplement_quantity = models.CharField(max_length=1000, blank=True, null=True)
    supplement_duration = models.CharField(max_length=1000, blank=True, null=True)
    physical_activity_y_n = models.CharField(max_length=30, choices=YES_NO_CHOICES, null=True, blank=True)
    type_physical_activity = models.TextField(null=True, blank=True)
    frequency_physical_activity = models.TextField(null=True, blank=True)
    diet = models.CharField(null=True, blank=True,choices=DIET_PREFERENCE_CHOICES)
    alcohol_y_n = models.CharField(max_length=30, choices=YES_NO_CHOICES, null=True, blank=True)
    alcohol_consumption_age_yrs = models.CharField(max_length=100, null=True, blank=True)
    quantity_alcohol_per_week = models.CharField(max_length=500, null=True, blank=True)
    duration_alcohol_consumption = models.CharField(max_length=500, null=True, blank=True)
    comments_alcohol = models.TextField(null=True, blank=True)
    tobacco_y_n = models.CharField(max_length=30, choices=YES_NO_CHOICES, null=True, blank=True)
    tobacco_exposure_modes = models.TextField(null=True, blank=True)  # Store comma-separated: e.g., "home,work"
    tobacco_types = models.TextField(null=True, blank=True)  # Store comma-separated: e.g., "cigarette,hookah"
    tobacco_consumption_age_yrs = models.CharField(max_length=100, null=True, blank=True)
    tobacco_frequency = models.CharField(max_length=50, null=True, blank=True)
    quantity_tobacco_per_week = models.CharField(max_length=500, null=True, blank=True)
    duration_tobacco_consumption = models.CharField(max_length=500, null=True, blank=True)
    comments_tobacco = models.TextField(null=True, blank=True)
    other_deleterious_habits = models.TextField(null=True, blank=True)
    marital_status = models.CharField(max_length=200, null=True, blank=True)
    has_children = models.BooleanField(null=True)  # yes/no radio button
    daughters = models.IntegerField(null=True, blank=True)
    sons = models.IntegerField(null=True, blank=True)
    age_at_menarche_yrs = models.IntegerField(null=True, blank=True)
    period_type = models.CharField(max_length=50, null=True, blank=True)
    date_last_menstrual_period = models.DateField(null=True, blank=True)
    menopause_status = models.CharField(max_length=50, null=True, blank=True)
    age_at_menopause_yrs = models.IntegerField(null=True, blank=True)
    complications_associated_with_menopause = models.TextField(null=True, blank=True)
    number_conceptions = models.IntegerField(null=True, blank=True)
    number_pregnancies = models.IntegerField(null=True, blank=True)
    number_abortions = models.IntegerField(null=True, blank=True)
    any_complications_during_pregnancy = models.TextField(null=True, blank=True)
    age_first_pregnancy = models.IntegerField(null=True, blank=True)
    breast_feeding = models.BooleanField(null=True)  # yes/no radio button
    fertility_treatment_y_n = models.BooleanField(null=True)  # yes/no radio button
    type_fertility_treatment = models.CharField(max_length=1000, null=True, blank=True)
    details_fertility_treatment = models.TextField(null=True, blank=True)
    cycles_fertility_treatment = models.IntegerField(null=True, blank=True)
    success_fertility_treatment = models.BooleanField(null=True)  # yes/no radio button
    type_birth_control_used = models.CharField(max_length=1000, null=True, blank=True)
    duration_birth_control = models.CharField(max_length=1000, null=True, blank=True)
    details_birth_control = models.TextField(null=True, blank=True)
    current_breast_cancer_detected_by = models.TextField(null=True)
    current_breast_cancer_detected_date = models.TextField(null=True)
    type_other_medical_history_1 = models.CharField(max_length=500, null=True, blank=True)
    diagnosis_year_other_medical_history_1 = models.CharField(max_length=500, null=True, blank=True)
    treatment_other_medical_history_1 = models.CharField(max_length=500, null=True, blank=True)
    type_other_medical_history_2 = models.CharField(max_length=500, null=True, blank=True)
    diagnosis_year_other_medical_history_2 = models.CharField(max_length=500, null=True, blank=True)
    treatment_other_medical_history_2 = models.CharField(max_length=500, null=True, blank=True)
    type_other_medical_history_3 = models.CharField(max_length=500, null=True, blank=True)
    diagnosis_year_other_medical_history_3 = models.CharField(max_length=500, null=True, blank=True)
    treatment_other_medical_history_3 = models.CharField(max_length=500, null=True, blank=True)
    type_other_medical_history_4 = models.CharField(max_length=500, null=True, blank=True)
    diagnosis_year_other_medical_history_4 = models.CharField(max_length=500, null=True, blank=True)
    treatment_other_medical_history_4 = models.CharField(max_length=500, null=True, blank=True)
    detected_by=models.CharField(choices=DETECTION_CHOICES,null=True, blank=True)
    complaint_detection_date = models.DateField(blank=True, null=True)
    symptom_1= models.CharField(max_length=20,choices=CLINICAL_SIGNS_CHOICES,null=True,blank=True)
    symptom_2= models.CharField(max_length=20,choices=CLINICAL_SIGNS_CHOICES,null=True,blank=True)
    symptom_3= models.CharField(max_length=20,choices=CLINICAL_SIGNS_CHOICES,null=True,blank=True)
    symptom_4= models.CharField(max_length=20,choices=CLINICAL_SIGNS_CHOICES,null=True,blank=True)
    rb_symptom1_duration = models.TextField(max_length=50,null=True,blank=True)
    rb_symptom2_duration= models.TextField(max_length=50,null=True,blank=True)
    rb_symptom3_duration= models.TextField(max_length=50,null=True,blank=True)
    rb_symptom4_duration= models.TextField(max_length=50,null=True,blank=True)
    lb_symptom1_duration= models.TextField(max_length=50,null=True,blank=True)
    lb_symptom2_duration= models.TextField(max_length=50,null=True,blank=True)
    lb_symptom3_duration= models.TextField(max_length=50,null=True,blank=True)
    lb_symptom4_duration= models.TextField(max_length=50,null=True,blank=True)
    diagnosis_age_yrs = models.PositiveIntegerField(null=True, blank=True)
    duration_of_current_complaints = models.CharField(max_length=255, null=True, blank=True)
    metastasis_symptoms = models.CharField(max_length=30, choices=YES_NO_CHOICES, null=True, blank=True)
    bone_pain = models.CharField(max_length=150, choices=YES_NO_CHOICES, null=True, blank=True)
    cough = models.CharField(max_length=150, choices=YES_NO_CHOICES, null=True, blank=True)
    jaundice = models.CharField(max_length=150, choices=YES_NO_CHOICES, null=True, blank=True)
    headache = models.CharField(max_length=150, choices=YES_NO_CHOICES, null=True, blank=True)
    weight_loss = models.CharField(max_length=105, choices=YES_NO_CHOICES, null=True, blank=True)
    type_previous_cancer = models.TextField(max_length=20,null=True,blank=True)
    year_diagnosed_previous_cancer = models.TextField(null=True,blank=True)
    treatment1_type_previous_cancer = models.TextField(null=True,choices=TREATMENT_CHOICES,blank=True,max_length=20)
    treatment_details = models.TextField(null=True, blank=True)
    treatment_duration = models.CharField(max_length=50, null=True, blank=True)
    treatment2_type_previous_cancer = models.TextField(null=True,choices=TREATMENT_CHOICES,blank=True,max_length=20)
    details_of_treatment2_taken = models.TextField(null=True, blank=True)
    treatment2_duration_previous_cancer = models.CharField(max_length=50, null=True, blank=True)
    treatment3_type_previous_cancer = models.TextField(null=True,choices=TREATMENT_CHOICES,blank=True,max_length=20)
    details_of_treatment3_taken = models.TextField(null=True, blank=True)
    treatment3_duration_previous_cancer = models.CharField(max_length=50, null=True, blank=True)
    treatment4_type_previous_cancer = models.TextField(null=True,choices=TREATMENT_CHOICES,blank=True,max_length=20)
    details_of_treatment4_taken = models.TextField(null=True, blank=True)
    treatment4_duration_previous_cancer = models.CharField(max_length=50, null=True, blank=True)
    siblings = models.TextField(max_length=150,null=True,choices=YES_NO_CHOICES,blank=True)
    sisters = models.IntegerField(null=True,blank=True)
    brothers = models.IntegerField(null=True,blank=True)
    fch1_type_of_cancer=models.TextField(max_length=1000,null=True,blank=True)
    fch1_degree_of_relation=models.TextField(max_length=1000,null=True,blank=True)
    fch1_type_of_relation=models.TextField(max_length=1000,null=True,blank=True)
    fch1_age_at_diagnosis = models.IntegerField(null=True,blank=True)
    fch2_type_of_cancer=models.TextField(max_length=1000,null=True,blank=True)
    fch2_degree_of_relation=models.TextField(max_length=1000,null=True,blank=True)
    fch2_type_of_relation=models.TextField(max_length=1000,null=True,blank=True)
    fch2_age_at_diagnosis = models.IntegerField(null=True,blank=True)
    past_outside_diagnostic_workup=models.TextField(max_length=1000,null=True,blank=True)
    usg_abdomen = models.TextField(max_length=1000,null=True,blank=True)
    diagnosis_usg_abdomen = models.TextField(max_length=1000,null=True,blank=True)
    details_diagnosis_usg_abdomen = models.TextField(max_length=1000,null=True,blank=True)
    cect_abd_thorax = models.TextField(max_length=1000,null=True,blank=True)
    visceral_metastasis_cect_abd_thorax = models.TextField(max_length=1000,null=True,blank=True)
    details_visceral_metastasis_cect_abd_thorax = models.TextField(max_length=1000,null=True,blank=True)
    pet_scan = models.TextField(max_length=1000,null=True,blank=True)
    visceral_metastasis_pet_scan = models.TextField(max_length=1000,null=True,blank=True)
    detail_visceral_metastasis_pet_scan = models.TextField(max_length=1000,null=True,blank=True)
    skeletal_metastasis_pet_scan = models.TextField(max_length=1000,null=True,blank=True)
    detail_skeletal_metastasis_pet_scan = models.TextField(max_length=1000,null=True,blank=True)
    bone_scan = models.TextField(max_length=1000,null=True,blank=True)
    skeletal_metastasis_bone_scan = models.TextField(max_length=1000,null=True,blank=True)
    detail_skeletal_metastasis_bone_scan = models.TextField(max_length=1000,null=True,blank=True)
    notes = models.TextField(max_length=1000,null=True,blank=True)
    
class clinical_examination (models.Model):
    SIDE_CHOICES=[
        ('right', 'Right'),
        ('left', 'Left'),
        ('both', 'Both'),
        ('absent', 'Absent'),
     ]
    
    BREAST_SIZE_CHOICES = [
        ('Extra Small', 'Extra Small'),
        ('Small', 'Small'),
        ('Medium', 'Medium'),
        ('Large', 'Large'),
    ]

    PTOSIS_CHOICES = [
        ('grade1', 'Grade 1 (Mid)'),
        ('grade2', 'Grade 2 (Moderate)'),
        ('grade3', 'Grade 3 (Advanced)'),
        ('pseudoptosis', 'Pseudoptosis'),
        ('maldistribution', 'Parenchymal Maldistribution'),
        ('no ptosis', 'No Ptosis'),
    ]
    LUMP_CHOICES = [
        ('definitely_palpable', 'Definitely Palpable'),
        ('vaguely_palpable', 'Vaguely Palpable'),
        ('diffuse', 'Diffuse'),
        ('no', 'No'),
    ]
    MASTITIS_CHOICES = [
        ('diffuse', 'Diffuse'),
        ('sectoral', 'Sectoral'),
    ]
    
    DISCHARGE_TYPE_CHOICES = [
        ('serous', 'Serous'),
        ('milky', 'Milky'),
        ('brown', 'Brown'),
        ('bloody', 'Bloody'),
    ]

    CONSISTENCY_CHOICES = [
        ('soft', 'Soft'),
        ('firm', 'Firm'),
        ('hard', 'Hard'),
        ('cystic', 'Cystic'),
        ('mobile', 'Mobile'),
    ]

    SIZE_CHOICES = [
        ('<2', '< 2 cm'),
        ('2-5', '2–5 cm'),
        ('>5', '> 5 cm'),
        ('nil', 'Nil'),
    ]

    FIXITY = [
    ('yes', 'Yes'),
    ('no', 'No'),
    ]

    CONSENT = [
    ('yes', 'Yes'),
    ('no', 'No'),
    ('discussed','Discussed')
    ]

    CONTRALATERAL = [
    ('normal', 'Normal'),
    ('diffuse_mastitis', 'Diffuse Mastitis'),
    ('localised_mastitis', 'Localised Mastitis'),
    ]

    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    surgery_id=models.IntegerField(null=True,blank=True)
    arm_edema = models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    breast_size = models.CharField(max_length=15, choices=BREAST_SIZE_CHOICES, null=True, blank=True)
    ptosis = models.CharField(max_length=30, choices=PTOSIS_CHOICES, null=True, blank=True)
    bra_size = models.IntegerField(null=True, blank=True)
    bra_size_cup = models.CharField(max_length=10, null=True, blank=True)
    lump_in_breast = models.CharField(max_length=30, choices=LUMP_CHOICES, null=True, blank=True)
    mastitis_type = models.CharField(max_length=15, choices=MASTITIS_CHOICES, null=True, blank=True)
    tenderness = models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    nipple_retraction = models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    nipple_discharge = models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    nipple_discharge_type = models.CharField(max_length=15, choices=DISCHARGE_TYPE_CHOICES, null=True, blank=True)
    skin_change = models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    skin_change_type = models.TextField(null=True, blank=True)
    location_right = models.TextField(null=True, blank=True)
    location_left = models.TextField(null=True, blank=True)
    lesion_category = models.CharField(max_length=1000, null=True, blank=True)
    location_picture = models.FileField(upload_to='lesion_pictures/', null=True, blank=True)
    lump_size = models.CharField(max_length=15, choices=SIZE_CHOICES, null=True, blank=True)
    lump_consistency = models.CharField(max_length=15, choices=CONSISTENCY_CHOICES, null=True, blank=True)
    sternal_notch_to_nipple_distance_cm = models.CharField(max_length=15, null=True, blank=True)
    tumor_distance_from_nipple = models.CharField(max_length=15, null=True, blank=True)
    distance_from_im_crease_lower_quadrant_tumor = models.CharField(max_length=15, null=True, blank=True)
    skin_tethering = models.CharField(max_length=50, null=True, blank=True)
    local_edema = models.CharField(max_length=50, null=True, blank=True)
    tumor_breast_ratio = models.IntegerField(null=True, blank=True)
    palpable_axillary_nodes_location = models.CharField(max_length=15,choices=SIDE_CHOICES,null=True, blank=True)
    palpable_axillary_nodes_number = models.TextField(max_length=15,null=True, blank=True)
    palpable_axillary_nodes_size = models.IntegerField(null=True, blank=True)
    palpable_axillary_nodes_fixity = models.CharField(max_length=15,choices=FIXITY,null=True, blank=True)
    palpable_supraclavicular_nodes_location = models.CharField(max_length=15, choices=SIDE_CHOICES,null=True, blank=True)
    palpable_supraclavicular_nodes_number = models.IntegerField(null=True, blank=True)
    palpable_supraclavicular_nodes_size = models.IntegerField(null=True, blank=True)
    palpable_supraclavicular_nodes_fixity = models.CharField(max_length=15,choices=FIXITY,null=True, blank=True)
    arm_circumfernce_cm = models.IntegerField(null=True, blank=True)
    arm_volume_cc = models.IntegerField(null=True, blank=True)
    arm_to_elbow_cm = models.IntegerField(null=True, blank=True)
    consent = models.TextField(null=True,choices=CONSENT,blank=True)
    contralateral_breast = models.TextField(max_length=50,null=True,choices=CONTRALATERAL,blank=True)
    diagnosis_and_advice_notes = models.TextField(null=True, blank=True)
    status_of_the_disease = models.TextField(null=True, blank=True)
    ecog = models.IntegerField(null=True, blank=True)
    on_examination_notes = models.TextField(null=True, blank=True)
    provisional_diagnosis = models.TextField(null=True, blank=True)
    follow_up_advised = models.TextField(null=True, blank=True)
    comments = models.TextField(null=True, blank=True)
    file_no=models.TextField(null=True, blank=True)
    surgery_date=models.TextField(null=True, blank=True)
    patient_name=models.TextField(null=True, blank=True)
    lump_location=models.TextField(null=True, blank=True)
    lump_location_category=models.TextField(null=True, blank=True)
    lump_quad1_location=models.TextField(null=True, blank=True)
    lump_quad2_location=models.TextField(null=True, blank=True)
    lump_palpable=models.TextField(null=True, blank=True)
    type=models.TextField(null=True, blank=True)
    on_examination=models.TextField(null=True, blank=True)

class test(models.Model):
     patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
     pain_info = models.IntegerField(null=True)

class casesummary(models.Model):
    
    CONSENT = [
    ('yes', 'Yes'),
    ('no', 'No'),
    ('discussed','Discussed')
    ]

    SIDE_CHOICES=[
        ('right', 'Right'),
        ('left', 'Left'),
    ]
    
    CT_CHOICES = [
    ('TX', 'TX'),
    ('T0', 'T0'),
    ('Tis', 'Tis'),
    ('Tis_DCIS', 'Tis (DCIS)'),
    ('Tis_LCIS', 'Tis (LCIS)'),
    ('Tis_Paget', "Tis (Paget's)"),
    ('T1', 'T1'),
    ('T1mi', 'T1mi'),
    ('T1a', 'T1a'),
    ('T1b', 'T1b'),
    ('T1c', 'T1c'),
    ('T2', 'T2'),
    ('T3', 'T3'),
    ('T4', 'T4'),
    ('T4a', 'T4a'),
    ('T4b', 'T4b'),
    ('T4c', 'T4c'),
    ('T4d', 'T4d'),
    ('data_not_available', 'Data not available'),
    ('not_applicable', 'Not applicable'),
    ]

    CN_CHOICES = [
    ('NX', 'NX'),
    ('N0', 'N0'),
    ('N1', 'N1'),
    ('N2', 'N2'),
    ('N2a', 'N2a'),
    ('N2b', 'N2b'),
    ('N3', 'N3'),
    ('N3a', 'N3a'),
    ('N3b', 'N3b'),
    ('N3c', 'N3c'),
    ('data_not_available', 'Data not available'),
    ('not_applicable', 'Not applicable'),
    ]

    CLINICAL_TUMOR_RESPONSE_CHOICES = [
    ("complete", "Complete Response"),
    ("partial", "Partial Response"),
    ("stable", "Stable Disease"),
    ("progressive", "Progressive Disease"),
    ("data_na", "Data not available"),
    ("not_applicable", "Not applicable"),
    ]

    MID_NAST_MODALITY_CHOICES = [
        ('mammogram', 'Mammogram'),
        ('cesm', 'CESM'),
        ('usg', 'USG'),
    ]

    MID_NAST_MAMMO_FOCALITY_CHOICES = [
        ('unifocal', 'Unifocal'),
        ('multifocal', 'Multifocal'),
        ('data_not_available', 'Data not available'),
        ('not_applicable', 'Not applicable'),
    ]

    MID_NAST_MAMMO_QUADRANT_CHOICES = [
        ('UCQ', 'Upper Central Quadrant'),
        ('UIQ', 'Upper Inner Quadrant'),
        ('LOQ', 'Lower Outer Quadrant'),
        ('LIQ', 'Lower Inner Quadrant'),
        ('CQ', 'Central Quadrant'),
        ('UQ', 'Upper Quadrant'),
        ('LQ', 'Lower Quadrant'),
        ('data_not_available', 'Data not available'),
        ('not_applicable', 'Not applicable'),
    ]

    LESION_LOCATION_CATEGORY_CHOICES = [
        ('unilateral', 'Unilateral'),
        ('partial', 'Bilateral'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    QUADRANT_LOCATION_CHOICES = [
        ('left', 'Left'),
        ('right', 'Right'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    
    SURGERY_TYPE_CHOICES = [
        ('mastectomy', 'Mastectomy'),
        ('total_reconstruction', 'Total Reconstruction'),
        ('bcs', 'BCS'),
        ('prophylactic_contralateral_mastectomy', 'Prophylactic Contralateral Mastectomy'),
    ]

    SURGERY_CLASSIFICATION_CHOICES = [
        ('mastectomy', 'Mastectomy'),
        ('mastectomy_impact', 'Mastectomy + Impact Based Reconstruction'),
        ('mastectomy_autologous', 'Mastectomy + Autologous (Flap Based) Reconstruction'),
        ('mastectomy_implant_flap', 'Mastectomy + Implant + Flap Based Reconstruction'),
        ('simple_lumpectomy', 'Conventional - Simple Lumpectomy'),
        ('oncoplastic_level_1', 'Oncoplastic - Level 1 Volume Displacement'),
        ('oncoplastic_level_2', 'Oncoplastic - Level 2 Volume Displacement'),
        ('oncoplastic_level_3', 'Oncoplastic - Level 3 Volume Replacement'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    EXCISED_NODES_CHOICES = [
        ('Palpable Node', 'Palpable Node'),
        ('Sentinel Node', 'Sentinel Node'),
        ('Axillary Node', 'Axillary Node'),
        ('Others', 'Others'),
        ('Data not available', 'Data not available'),
        ('Not applicable', 'Not applicable'),
    ]

    RADIOLOGY_CHOICES = [
    ('Mammography With Tomosynthesis', 'Mammography With Tomosynthesis'),
    ('Sanomammography', 'Sanomammography'),
    ('CESM', 'CESM'),
    ('PET CT', 'PET CT'),
    ('MRI', 'MRI'),
    ('CT Scan', 'CT Scan'),
    ('None', 'None'),
    ('Data not available', 'Data not available'),
    ]

    OTHER_INVESTIGATION_CHOICES = [
    ('FNAC', 'FNAC'),
    ('Biopsy', 'Biopsy'),
    ('VABB', 'VABB'),
    ('Blood Investigation', 'Blood Investigation'),
    ('Bone Density Scan', 'Bone Density Scan'),
    ('Other', 'Other'),
    ('None', 'None'),
    ('Data not available', 'Data not available'),
    ]

    recurrence_status_choices=[
        ('yes', 'Yes'),
        ('no', 'No'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    recurrence_type_choices=[
        ('locoregional', 'Locoregional recurrence'),
        ('distant', 'Distant recurrence'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    followup_status_choices=[
        ('survivor_disease_free', 'Survivor disease free'),
        ('survivor_with_recurrence', 'Survivor with recurrence'),
        ('deceased', 'Deceased'),
        ('lost_to_follow_up', 'Lost to Follow-Up'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    
    POST_UP_CHOICES = [("yes", "Yes"), ("no", "No")]

    COMPLICATION_CHOICES = [
    ("seroma", "Seroma"),
    ("minor_wound", "Minor wound dehiscence"),
    ("flap_necrosis", "Flap Necrosis"),
    ("haematoma", "Haematoma"),
    ("surgical_site_infection", "Surgical Site Infection"),
    ("delayed_wound_healing", "Delayed Wound Healing"),
    ("lymphoedema", "Lymphoedema"),
    ("nausea", "Nausea"),
    ("fever", "Fever"),
    ("pain", "Pain"),
    ("single_organ_dysfunction", "Single Organ Dysfunction"),
    ("multi_organ_dysfunction", "Multi Organ Dysfunction"),
    ("Others", "Others"),
    ("no_complications", "No Complications"),
    ("Data not available", "Data not available"),
    ("Not applicable", "Not applicable"),
    ]
    
    COMPLICATION_GRADES = [
    ("grade1", "Grade I"),
    ("grade2", "Grade II"),
    ("grade3a", "Grade IIIa"),
    ("grade3b", "Grade IIIb"),
    ("grade4a", "Grade IVa"),
    ("grade4b", "Grade IVb"),
    ("grade5", "Grade V"),
    ("Data not available", "Data not available"),
    ("Not applicable", "Not applicable"),
    ]

    AST = [
    ('yes', 'Yes'),
    ('no', 'No'),  
    ]
     
    TUMOR_FOCALITY_CHOICES = [
        ('unifocal', 'Unifocal'),
        ('multifocal', 'Multifocal'),
        ('not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    MARGIN_STATUS_CHOICES = [
        ('positive', 'Positive'),
        ('negative', 'Negative'),
        ('not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    PATHOLOGICAL_RESPONSE_CHOICES = [
        ('pcr', 'pCR (Pathological Complete Response)'),
        ('residual', 'Residual Disease'),
        ('not_available', 'Data Not Available'),
    ]

    NODE_CHOICES = [
        ('palpable', 'Palpable nodes'),
        ('sentinel', 'Sentinel nodes'),
        ('axillary', 'Axillary nodes'),
        ('others', 'Others'),
    ]
    TYPE_OF_NAST_CHOICES = [
        ("NACT", "NACT"),
        ("NAHT", "NAHT"),
        ("NACT+NAHT", "NACT+NAHT"),
    ]
    TYPE_OF_AST_CHOICES = [
        ("ACT", "ACT"),
        ("AHT", "AHT"),
        ("ACT+AHT", "ACT + AHT"),
    ]
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    case_summary_id=models.IntegerField(null=True,blank=True)
    surgery_id=models.IntegerField(null=True,blank=True)
    followup_id=models.IntegerField(null=True,blank=True)
    lesion_location=models.CharField(max_length=15, choices=SIDE_CHOICES, null=True, blank=True)
    biopsy_diagnosis=models.TextField(max_length=1000,blank=True,null=True)
    chief_complaint_symptoms=models.TextField(max_length=1000,blank=True,null=True)
    past_outside_diagnostic_workup_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    podw_mammogram=models.TextField(max_length=1000,blank=True,null=True)
    podw_usg=models.TextField(max_length=1000,blank=True,null=True)
    podw_petct=models.TextField(max_length=1000,blank=True,null=True)
    podw_mri=models.TextField(max_length=1000,blank=True,null=True)
    podw_ctscan=models.TextField(max_length=1000,blank=True,null=True)
    podw_fnac=models.TextField(max_length=1000,blank=True,null=True)
    podw_biopsy=models.TextField(max_length=1000,blank=True,null=True)
    podw_receptor_status=models.TextField(max_length=1000,blank=True,null=True)
    podw_other=models.TextField(max_length=1000,blank=True,null=True)
    podw_comments=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_mammogram=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_usg=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_cesm=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_petct=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_mri=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_ctscan=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_other=models.TextField(max_length=1000,blank=True,null=True)
    radiology_workup_comments=models.TextField(max_length=1000,blank=True,null=True)
    clinical_staging_radiology_cT = models.CharField(max_length=20, choices=CT_CHOICES, null=True, blank=True)
    clinical_staging_radiology_cN = models.CharField(max_length=20, choices=CN_CHOICES, null=True, blank=True)
    fnac_breast_date=models.DateField(blank=True, null=True)
    fnac_impression=models.TextField(max_length=1000,blank=True,null=True)
    date_of_biopsy=models.DateField(blank=True, null=True)
    biopsy_impression=models.TextField(max_length=1000,blank=True,null=True)
    tumor_biopsy_er_status=models.TextField(max_length=1000,blank=True,null=True)
    tumor_biopsy_er_percent=models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    tumor_biopsy_pr_status=models.TextField(max_length=1000,blank=True,null=True)
    tumor_biopsy_pr_percent=models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    tumor_biopsy_her2_status=models.TextField(max_length=1000,blank=True,null=True)
    tumor_biopsy_her2_grade=models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    tumor_biopsy_fish_status=models.TextField(max_length=1000,blank=True,null=True)
    her2_fish_cep17_erbb2_ratio=models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    tumor_biopsy_ki67_percent=models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    biopsy_histopath_comments=models.TextField(max_length=1000,blank=True,null=True)
    nast_yes_no=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    type_of_nast = models.CharField(max_length=20,choices=TYPE_OF_NAST_CHOICES,null=True,blank=True)
    nact_start_date=models.DateField(blank=True, null=True)
    nact_end_date=models.DateField(blank=True, null=True)
    nact_regimen=models.TextField(max_length=1000,blank=True,null=True)
    nact_frequency=models.TextField(max_length=1000,blank=True,null=True)
    naht_start_date=models.DateField(blank=True, null=True)
    naht_end_date=models.DateField(blank=True, null=True)
    naht_regimen=models.TextField(max_length=1000,blank=True,null=True)
    naht_frequency=models.TextField(max_length=1000,blank=True,null=True)
    nast_comments=models.TextField(max_length=1000,blank=True,null=True)
    NACT_Clinical_Tumor_Response_NACT=models.CharField(max_length=30, choices=CLINICAL_TUMOR_RESPONSE_CHOICES, null=True, blank=True)
    onco_psych_counsell_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    onco_psych_comments=models.TextField(max_length=1000,blank=True,null=True)
    nutrition_counsell_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    nutrition_comments=models.TextField(max_length=1000,blank=True,null=True)
    pre_test_counsell_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    genetic_test_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    test_report_date=models.DateField(blank=True, null=True)
    genetic_test_impression=models.TextField(max_length=1000,blank=True,null=True)
    post_test_counsell_status_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    genetics_comments=models.TextField(max_length=1000,blank=True,null=True)
    shared_decision_making=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_workup_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    mid_nast_modality=models.CharField(max_length=50, choices=MID_NAST_MODALITY_CHOICES, null=True, blank=True)
    mid_nast_mammogram_date=models.DateField(blank=True,null=True)
    mid_nast_mammogram_focality=models.CharField(max_length=50, choices=MID_NAST_MAMMO_FOCALITY_CHOICES, null=True, blank=True)
    mid_nast_mammogram_size=models.TextField(blank=True,null=True)
    mid_nast_mammogram_nodes=models.TextField(blank=True,null=True)
    mid_nast_mammogram_contralateral_side_findings=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_mammogram_clipping=models.CharField(max_length=15,choices=CONSENT, null=True,blank=True)
    mid_nast_mammogram_quadrant_location=models.CharField(max_length=50,choices=MID_NAST_MAMMO_QUADRANT_CHOICES,null=True,blank=True)
    mid_nast_mammogram_clock_position=models.CharField(max_length=1000,blank=True,null=True)
    mid_nast_cesm_date=models.DateField(blank=True,null=True)
    mid_nast_cesm_focality=models.CharField(max_length=50, choices=MID_NAST_MAMMO_FOCALITY_CHOICES, null=True, blank=True)
    mid_nast_cesm_size=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_cesm_nodes=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_cesm_contralateral_side_findings=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_cesm_clipping=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    mid_nast_cesm_quadrant_location=models.CharField(max_length=50,choices=MID_NAST_MAMMO_QUADRANT_CHOICES,null=True,blank=True)
    mid_nast_cesm_clock_position=models.CharField(max_length=1000,blank=True,null=True)
    mid_nast_extent_of_irregularity=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_dcis=models.CharField(max_length=50, choices=CONSENT, null=True, blank=True)
    mid_nast_dcis_extent=models.TextField(max_length=1000,blank=True,null=True)
    mid_nast_workup_comments=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_workup_y_n=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    post_nast_modality=models.CharField(max_length=50, choices=MID_NAST_MODALITY_CHOICES, null=True, blank=True)
    post_nast_mammogram_date=models.DateField(blank=True,null=True)
    post_nast_mammogram_focality=models.CharField(max_length=50, choices=MID_NAST_MAMMO_FOCALITY_CHOICES, null=True, blank=True)
    post_nast_mammogram_size=models.TextField(blank=True,null=True)
    post_nast_mammogram_nodes=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_mammogram_contralateral_side_findings=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_mammogram_clipping=models.CharField(max_length=15,choices=CONSENT, null=True,blank=True)
    post_nast_mammogram_quadrant_location=models.CharField(max_length=50,choices=MID_NAST_MAMMO_QUADRANT_CHOICES,null=True,blank=True)
    post_nast_mammogram_clock_position=models.CharField(max_length=1000,blank=True,null=True)
    post_nast_cesm_date=models.DateField(blank=True,null=True)
    post_nast_cesm_focality=models.CharField(max_length=50, choices=MID_NAST_MAMMO_FOCALITY_CHOICES, null=True, blank=True)
    post_nast_cesm_size=models.TextField(blank=True,null=True)
    post_nast_cesm_nodes=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_cesm_contralateral_side_findings=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_cesm_clipping=models.CharField(max_length=15, choices=CONSENT, null=True, blank=True)
    post_nast_cesm_quadrant_location=models.CharField(max_length=50,choices=MID_NAST_MAMMO_QUADRANT_CHOICES,null=True,blank=True)
    post_nast_cesm_clock_position=models.CharField(max_length=1000,blank=True,null=True)
    post_nast_extent_of_irregularity=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_dcis=models.CharField(max_length=50, choices=CONSENT, null=True, blank=True)
    post_nast_dcis_extent=models.TextField(max_length=1000,blank=True,null=True)
    post_nast_workup_comments=models.TextField(max_length=1000,blank=True,null=True)
    surgery_notes=models.TextField(max_length=1000,blank=True,null=True)
    surgery_date=models.DateField(blank=True,null=True)
    location_of_lesion_category=models.CharField(max_length=50,choices=LESION_LOCATION_CATEGORY_CHOICES,null=True,blank=True)
    breast_with_tumor_location_of_lesion=models.CharField(max_length=50,choices=QUADRANT_LOCATION_CHOICES,null=True,blank=True)
    type_of_surgery=models.CharField(max_length=50,choices=QUADRANT_LOCATION_CHOICES,null=True,blank=True)
    surgery_classification=models.CharField(choices=SURGERY_CLASSIFICATION_CHOICES,max_length=1000,null=True,blank=True)
    nodes_excised_surgery=models.CharField(choices=EXCISED_NODES_CHOICES,max_length=1000,null=True,blank=True)
    hospital=models.TextField(max_length=1000,blank=True,null=True)
    surgery_comments=models.TextField(max_length=1000,blank=True,null=True)
    last_immediate_fup_date=models.DateField(blank=True, null=True)
    next_immediate_fup_visit_date=models.DateField(blank=True, null=True)
    reason_complaint=models.TextField(max_length=10000,blank=True, null=True)
    clinician_advice=models.TextField(max_length=10000,blank=True, null=True)
    immediate_fup_comments=models.TextField(max_length=10000,blank=True, null=True)
    last_annual_fup_date=models.DateField(blank=True, null=True)
    clinical_examination_findings=models.TextField(max_length=10000,blank=True, null=True)
    radiation_received= models.CharField(max_length=10, choices=CONSENT, null=True, blank=True)
    radiation_start_date= models.DateField(null=True, blank=True)
    radiation_finish_date= models.DateField(null=True, blank=True)
    name_of_hospital= models.TextField(max_length=255, null=True, blank=True)
    radiation_type= models.TextField(max_length=255, null=True, blank=True)
    rt_technique_3dcrt_fifimrt_rapidarc= models.TextField(max_length=255, null=True, blank=True)
    dose_fractionation_protocol_conventional_moderate= models.TextField(max_length=255, null=True, blank=True)
    boost_planning_technique_electron_3dcrt_rapidarc= models.TextField(max_length=255, null=True, blank=True)
    radiation_toxicity = models.TextField(max_length=255, null=True, blank=True)
    radiation_comments = models.TextField(max_length=255, null=True, blank=True)
    radiologyCheckboxes=models.CharField(max_length=50,choices=RADIOLOGY_CHOICES, blank=True, null=True)
    radioDate=models.DateField(blank=True, null=True)
    radioImpression=models.TextField(max_length=10000, blank=True, null=True)
    otherInvestigationCheckboxes=models.CharField(max_length=1000,choices=OTHER_INVESTIGATION_CHOICES, blank=True, null=True)
    otherTextInput=models.TextField(max_length=10000, blank=True, null=True)
    otherDate=models.DateField(blank=True, null=True)
    otherImpression=models.TextField(max_length=10000, blank=True, null=True)
    recurrence_status=models.CharField(max_length=500,choices=recurrence_status_choices, blank=True, null=True)
    recurrence_type=models.CharField(max_length=500,choices=recurrence_type_choices, blank=True, null=True)
    recurrence_date=models.DateField(blank=True, null=True)
    followup_status=models.CharField(max_length=500,choices=followup_status_choices, blank=True, null=True)
    date_of_death=models.DateField(blank=True, null=True)
    followup_date=models.DateField(blank=True, null=True)
    followup_comments=models.TextField(max_length=10000, blank=True, null=True)
    complications = models.CharField(max_length=10, choices=POST_UP_CHOICES, null=True, blank=True)
    date_complication = models.DateField(blank=True, null=True)
    type_of_post_surgery_complication = models.CharField(choices=COMPLICATION_CHOICES, blank=True, null=True,max_length=50)  # List of values
    post_surgery_complication_grade = models.CharField(blank=True, choices=COMPLICATION_GRADES, null=True, max_length=5000)  # List of values
    treatment_for_post_surgery_complication = models.TextField(blank=True, null=True,max_length=10000)
    complications_comments = models.TextField(blank=True, null=True, max_length=10000)
    ast_given=models.CharField(max_length=50,choices=AST, null=True, blank=True)
    type_of_ast=models.CharField(max_length=50,choices=TYPE_OF_AST_CHOICES, null=True, blank=True)
    act_start_date=models.DateField(blank=True, null=True)
    act_end_date=models.DateField(blank=True, null=True)
    act_regimen=models.TextField(max_length=10000,blank=True,null=True)
    act_frequency=models.TextField(max_length=10000,blank=True,null=True)
    aht_start_date=models.DateField(blank=True, null=True)
    aht_end_date= models.DateField(blank=True, null=True)
    aht_regimen= models.TextField(max_length=10000,blank=True,null=True)
    aht_frequency= models.TextField(max_length=10000,blank=True,null=True)
    surgery_block_report_tumor_size=models.TextField(blank=True,null=True)
    focality_on_path=models.CharField(choices=TUMOR_FOCALITY_CHOICES,max_length=100,null=True,blank=True)
    margin_positivity_frozen=models.CharField(choices=MARGIN_STATUS_CHOICES,max_length=100,null=True,blank=True)
    surgery_diagnosis=models.TextField(max_length=1000,blank=True,null=True)
    surgery_block_report_grade=models.TextField(max_length=1000,blank=True,null=True)
    sx_block_report_lvi_percent_or_comments=models.CharField(max_length=1000,blank=True,null=True)
    surgery_block_report_perineural_invasion=models.TextField(max_length=1000,blank=True,null=True)
    extra_nodal_extension=models.TextField(max_length=1000,blank=True,null=True)
    surgery_histopath_comments=models.TextField(max_length=1000,blank=True,null=True)
    pathological_tumor_response=models.CharField(choices=PATHOLOGICAL_RESPONSE_CHOICES,max_length=100,null=True,blank=True)
    nodes_excised_sx_histopath=models.CharField(choices=NODE_CHOICES,max_length=100,null=True,blank=True)
    palpable_no_of_nodes_removed=models.CharField(max_length=100,null=True,blank=True)
    palpable_no_of_nodes_positive=models.CharField(max_length=100,null=True,blank=True)
    surgery_block_report_sentinel_node_number_removed=models.CharField(max_length=100,null=True,blank=True)
    surgery_block_report_sentinel_node_number_positive=models.CharField(max_length=100,null=True,blank=True)
    surgery_block_report_axillary_node_number_removed=models.CharField(max_length=100,null=True,blank=True)
    surgery_block_report_axillary_node_number_positive=models.CharField(max_length=100,null=True,blank=True)
    other_no_of_nodes_removed=models.CharField(max_length=100,null=True,blank=True)
    other_no_of_nodes_positive=models.CharField(max_length=100,null=True,blank=True)
    proms_annual_fup_rate=models.TextField(max_length=1000,blank=True,null=True)
    proms_comments=models.TextField(max_length=1000,blank=True,null=True)

class flightPlan(models.Model):
    patient = models.ForeignKey(PatientBasicInfo, on_delete=models.CASCADE)
    shared_decision_making = models.TextField(blank=True, null=True)
    notes_comments = models.TextField(blank=True, null=True)

    image_data = models.BinaryField(blank=True, null=True)                      
    image_content_type = models.CharField(max_length=50, blank=True, null=True) 

    def __str__(self):
        return f"Flight Plan for {self.patient.name}"

    def get_image_data_url(self):
        if self.image_data and self.image_content_type:
            import base64
            return f"data:{self.image_content_type};base64,{base64.b64encode(self.image_data).decode('utf-8')}"
        return None
class surgery_bcs(models.Model):
    BENIGN_CASE_CHOICES = [
        ("fibroadenomas", "Fibroadenomas"),
        ("cysts", "Cysts"),
        ("intraductal_papilloma", "Intraductal Papilloma"),
        ("breast_abscess", "Breast Abscess"),
        ("duct_ectasia", "Duct Ectasia"),
        ("phyllodes_tumors", "Phyllodes Tumors"),
        ("fat_necrosis", "Fat Necrosis"),
        ("mastitis", "Mastitis"),
        ("adenosis", "Adenosis"),
        ("hyperplasia", "Hyperplasia (Ductal or Lobular)"),
        ("not_available", "Data Not Available"),
        ("not_applicable", "Not Applicable"),
    ]
    SURGERY_CLASSIFICATION_CHOICES = [
        ('conventional-simple_lumpectomy', 'Conventional - Simple Lumpectomy'),
        ('oncoplastic-level1volumedisplacement', 'Oncoplastic-level-1 Volume Displacement'),
        ('oncoplastic-level2volumedisplacement', 'Oncoplastic-level-2 Volume Displacement'),
        ('oncoplastic-level3volumereplacement', 'Oncoplastic-level-3 Volume Replacement'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    BCS_TYPE_CHOICES = [
        ('conventional_surgery', 'Conventional Surgery'),
        ('oncoplastic_surgery', 'Oncoplastic Surgery'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    CONVENTIONAL_SURGERY_CHOICES = [
        ('simple_conservation', 'Simple Conservation/Lumpectomy'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    ONCOPLASTIC_SURGERY_TYPE_CHOICES = [
        ('level1', 'Volume Displacement - Level 1 (Local tissue rearrangement)'),
        ('level2', 'Volume Displacement - Level 2 (Therapeutic Mammoplasty)'),
        ('level3', 'Volume Replacement - Level 3 (Perforator Flap: miniLD)'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    BREAST_SIZE_CHOICES = [
        ('extra small', 'Extra Small'),
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
        ('xl', 'XL'),
        ('xxl', 'XXL'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    TUMOR_BREAST_RATIO_CHOICES = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    PTOSIS_CHOICES = [
        ('no_ptosis', 'No Ptosis'),
        ('grade1', 'Grade I'),
        ('grade2', 'Grade II'),
        ('grade3', 'Grade III'),
        ('pseudoptosis', 'Pseudoptosis'),
        ('parenchymal maldistribution', 'Parenchymal Maldistribution'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    RESECTION_TYPE_CHOICES = [
        ('Lumpectomy', 'Lumpectomy'),
        ('Quadrantectomy/wedge Resection', 'Quadrantectomy/wedge Resection'),
        ('Extreme Resection', 'Extreme Resection'),
        ('Resection of MF Tumor', 'Resection of MF Tumor'),
        ('Resection of MC Tumor', 'Resection of MC Tumor'),
        ('Extensive DCIS(eDCIS)', 'Extensive DCIS(eDCIS)'),
        ('Extended Resection', 'Extended Resection'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    RESECTION_GUIDANCE_CHOICES = [
        ('usg_guided', 'USG Guided'),
        ('wire_guided', 'Wire Guided'),
        ('icg_guided', 'ICG Guided'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    LOCAL_TISSUE_REARRANGEMENT_CHOICES = [
        ('simple_oncoplastic_closure/approximation', 'Simple Oncoplastic closure/approximation'),
        ('grisotti_flap', 'Grisotti Flap'),
        ('round_block_technique', 'Round Block Technique'),
        ('batwing_mastopexy', 'Batwing Mastopexy'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    TM_TYPE_CHOICES = [
        ('simple', 'Simple'),
        ('complex', 'Complex'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    PLAN_CHOICES = [
        ('wise_plan', 'Wise Plan'),
        ('vertical_scar', 'Vertical Scar'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    YES_NO_CHOICES = [
        ('yes', 'Yes'),
        ('no', 'No'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    TECHNIQUE_USED_L2_CHOICES = [
        ('uni pedicle', 'Uni Pedicle'),
        ('dual pedicle', 'Dual Pedicle'),
        ('round block technique', 'Round Block Technique'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    SIMPLE_PEDICLE_TYPE_CHOICES = [
        ('lower', 'Lower'),
        ('superior', 'Superior'),
        ('superio-medial', 'Superio-Medial'),
        ('lateral', 'Lateral'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    COMPLEX_TUMOR_FILLED_TYPE_CHOICES = [
        ('extended_primary_pedicle', 'Extended Primary Pedicle'),
        ('secondary_pedicle', 'Secondary Pedicle'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    COMPLEX_PRIMARY_PEDICLE_TYPE_CHOICES = [
        ('superior_pedicle', 'Superior Pedicle'),
        ('inferior_pedicle', 'Inferior Pedicle'),
        ('superio-medial_pedicle', 'Superio-Medial Pedicle'),
        ('inferior_medial_&_lateral_pedicle', 'Inferior Medial & Lateral Pedicle'),
        ('lateral_pedicle', 'Lateral Pedicle'),
        ('inferior_medial_pedicle', 'Inferior Medial Pedicle'),
        ('central_mound', 'Central Mound'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    COMPLEX_SECONDARY_PEDICLE_TYPE_CHOICES = [
        ('superior_pedicle', 'Superior Pedicle'),
        ('inferior_pedicle', 'Inferior Pedicle'),
        ('superio-medial_pedicle', 'Superio-Medial Pedicle'),
        ('inferior_lateral_&_medial_pedicle', 'Inferior Lateral & Medial Pedicle'),
        ('inferior_lateral_pedicle', 'Inferior Lateral Pedicle'),
        ('inferior_medial_pedicle', 'Inferior Medial Pedicle'),
        ('central_mound', 'Central Mound'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]

    NAC_COMPLEX_CHOICES = [
        ('nac graft', 'NAC Graft'),
        ('re-positioning', 'Re-Positioning'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    PEDICLE_USED_BWOT_CHOICES = [
    ("il_nac", "IL-NAC"),
    ("ilcp_nac", "ILCP-NAC"),
    ("ilp_nac", "ILP-NAC"),
    ("imp_nac", "IMP-NAC"),
    ("ip_nac", "IP-NAC"),
    ("lp_nac", "LP-NAC"),
    ("mp_nac", "MP-NAC"),
    ("slp_nac", "SLP-NAC"),
    ("smp_nac", "SMP-NAC"),
    ("sp_nac", "SP-NAC"),
    ("data_not_available", "Data Not Available"),
    ("not_applicable", "Not Applicable"),
    ]
    PF_USED_TYPE_CHOICES = [
    ("thoraco_epigastric_flap", "Thoraco-Epigastric Flap"),
    ("licap", "LICAP"),
    ("aicap", "AICAP"),
    ("micap", "MICAP"),
    ("ltap", "LTAP"),
    ("tdap", "TDAP"),
    ("dual_flap", "Dual Flap"),
    ("multiple_flap", "Multiple/Combination Flap"),
    ("data_not_available", "Data Not Available"),
    ("not_applicable", "Not Applicable"),
    ]
    S_M_FLAP_CHOICES = [
    ("single", "Single"),
    ("multiple", "Multiple"),
    ("data_not_available", "Data Not Available"),
    ]
    FLAP_VASCULARITY_CHOICES = [
    ("icg", "ICG"),
    ("others", "Others"),
    ("data_not_available", "Data Not Available"),
    ("not_applicable", "Not Applicable"),
    ]
    FLAP_ASSESSMENT_CHOICES = [
    ("good", "Good"),
    ("poor", "Poor"),
    ("fair", "Fair"),
    ("data_not_available", "Data Not Available"),
    ("not_applicable", "Not Applicable"),
    ]
    SKIN_INICISION_CHOICES = [
    ('inframammary', 'Inframammary Mammary Fold Incision'),
    ('lateral_fold', 'Lateral Fold/ Lateral Crease'),
    ('circum_areolar_margin', 'Circum Areolar (At Areolar Margin)'),
    ('circum_areolar_away', 'Circum Areolar (Away From Margin)'),
    ('others', 'Others'),
    ('not_applicable', 'Not Applicable'),
    ('vertical_mammoplasty', 'Vertical Mammoplasty'),
    ('wise_pattern', 'Wise Pattern'),
    ('vertical_scar', 'Vertical Small Scar'),
    ('axillary', 'Axillary'),
    ('data_na', 'Data Not Available'),
    ]
    SYM_SURGERY_CHOICES = [
    ('implant', 'Implant'),
    ('reduction', 'Reduction Mammoplasty'),
    ('mastopexy', 'Mastopexy'),
    ('others', 'Others'),
    ('none', 'None'),
    ('data_not_available', 'Data Not Available'),
    ]
    SLNB_GUIDED_CHOICES = [
    ('palpation', 'Palpation'),
    ('usg', 'USG Guided'),
    ('marker', 'Marker Guided - TAD'),
    ('stryker', 'Stryker Camera Guided'),
    ('blue_dye', 'Blue Dye'),
    ('gamma_probe', 'Radioisotope Guided (Gamma Probe)'),
    ('data_not_available', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
    ]
    FNAC_STATUS_CHOICES = [
    ('positive', 'Positive'),
    ('negative', 'Negative'),
    ('data_not_available', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
    ]
    METHOD_OF_LABELLING_CHOICES = [
        ('icg', 'ICG (Fluorescence)'),
        ('blue_dye', 'Blue Dye'),
        ('icg+blue dye', 'ICG(Fluorescence) + Blue Dye'),
        ('not_done', 'Not Done'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    COSMETIC_SCORE_CHOICES = [
        ('excellent', 'Excellent (9–10)'),
        ('good', 'Good (6–8)'),
        ('fair', 'Fair (4–5)'),
        ('poor', 'Poor (0–3)'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    COMPLICATION_CHOICES = [
        ('yes', 'Yes'),
        ('no', 'No'),
        ('data_not_available', 'Data Not Available'),
    ]
    COMPLICATION_CATEGORY_CHOICES = [
        ('minor', 'Minor'),
        ('major', 'Major'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    TREATMENT_TYPE_CHOICES = [
    ('surgical', 'Surgical'),
    ('non-surgical', 'Non-Surgical'),
    ('data_not_available', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
    ]
    NODES_EXCISED_CHOICES = [
        ('palpable_node', 'Palpable Node'),
        ('sentinel_node', 'Sentinel Node'),
        ('axillary_node', 'Axillary Node'),
        ('others', 'Others'),
        ('data_not_available', 'Data Not Available'),
        ('not_applicable', 'Not Applicable'),
    ]
    LYMPH_NODES_EXCISED_CHOICES = [
    ('I', 'I'),
    ('II', 'II'),
    ('III', 'III'),
    ('NOT_APPLICABLE', 'Not Applicable'),
    ('DATA_NOT_AVAILABLE', 'Data Not Available'),
    ]
    POST_SURGERY_COMPLICATION_CHOICES = [
    ('seroma', 'Seroma'),
    ('minor_wound', 'Minor wound dehiscence'),
    ('flap_necrosis', 'Flap Necrosis'),
    ('haematoma', 'Haematoma'),
    ('surgical_site_infection', 'Surgical Site Infection'),
    ('delayed_wound_healing', 'Delayed Wound Healing'),
    ('lymphoedema', 'Lymphoedema'),
    ('nausea', 'Nausea'),
    ('fever', 'Fever'),
    ('pain', 'Pain'),
    ('single_organ_dysfunction', 'Single Organ Dysfunction'),
    ('multi_organ_dysfunction', 'Multi Organ Dysfunction'),
    ('Others', 'Others'),
    ('multiple_complications', 'Multiple Complications'),
    ('data_not_available', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
    ]
    POST_SURGERY_COMPLICATION_GRADE_CHOICES = [
    ('I', 'GRADE I'),
    ('II', 'GRADE II'),
    ('IIIa', 'GRADE IIIa'),
    ('IIIb', 'GRADE IIIb'),
    ('IVa', 'GRADE IVa'),
    ('IVb', 'GRADE IVb'),
    ('V', 'GRADE V'),
    ('DATA_NOT_AVAILABLE', 'Data Not Available'),
    ('NOT_APPLICABLE', 'Not Applicable'),
    ]
    QUADRANT_CHOICES = [
    ("UOQ", "UOQ"),  # Upper Outer Quadrant
    ("LOQ", "LOQ"),  # Lower Outer Quadrant
    ("CQ", "CQ"),    # Central Quadrant
    ("LQ", "LQ"),    # Lateral Quadrant
    ("Not_Applicable", "Not Applicable"),
    ("UIQ", "UIQ"),  # Upper Inner Quadrant
    ("LIQ", "LIQ"),  # Lower Inner Quadrant
    ("UQ", "UQ"),    # Upper Quadrant
    ("Data_Not_Available", "Data Not Available"),
    ]
    TUMOR_CHOICES = [
    ("Left", "Left"),
    ("Right", "Right"),
    ("Data_Not_Available", "Data Not Available"),
    ("Not_Applicable", "Not Applicable"),
    ]
    LESION_LOCATION_CHOICES = [
    ('unilateral', 'Unilateral'),
    ('bilateral', 'Bilateral'),
    ('data_na', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
]
    HOSPITAL_CHOICES = [
    ('jehangir', 'Jehangir Hospital'),
    ('ruby_hall', 'Ruby Hall Clinic'),
    ('oyester_pearl', 'Oyester & Pearl'),
    ('others', 'Others'),
    ('data_na', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
]
    BREAST_TUMOR_CLASSIFICATION_CHOICES = [
    ('malignantlb', 'Malignant - Left Breast'),
    ('benignlb', 'Benign - Left Breast'),
    ('malignantrb', 'Malignant - Right Breast'),
    ('benignrb', 'Benign - Right Breast'),
    ('data_not_available', 'Data Not Available'),
    ('not_applicable', 'Not Applicable'),
    ]
    surgery_bcs = models.AutoField(primary_key=True)
    patient_id = models.ForeignKey(PatientBasicInfo, on_delete=models.CASCADE)
    clock_position_lesion1 = models.CharField(max_length=200, blank=True, null=True)
    clock_position_of_lesion_2=models.CharField(max_length=200, blank=True, null=True)
    second_quadrant_lesion_location_within_the_breast=models.CharField(max_length=30,choices=QUADRANT_CHOICES,blank=True,null=True)
    lesion_location_within_the_breast=models.CharField(max_length=300,choices=QUADRANT_CHOICES,blank=True,null=True)
    breast_without_tumor=models.CharField(max_length=300,choices=TUMOR_CHOICES,blank=True,null=True)
    breast_with_tumor_location_of_lesion=models.CharField(max_length=300,choices=TUMOR_CHOICES,blank=True,null=True)
    location_of_lesion_category=models.CharField(max_length=300,choices=TUMOR_CHOICES,blank=True,null=True)
    surgery_notes=models.TextField(blank=True,null=True)
    past_breast_surgical_history=models.CharField(max_length=300,choices=YES_NO_CHOICES,blank=True,null=True)
    past_breast_surgical_history_details=models.TextField(blank=True,null=True)
    diagnosis=models.TextField(blank=True,null=True)
    anaesthetist_name=models.TextField(blank=True,null=True)
    surgery_date=models.DateField(blank=True,null=True)
    hospital=models.CharField(choices=HOSPITAL_CHOICES,blank=True,null=True)
    hospital_others=models.TextField(blank=True,null=True)
    breast_tumor_classification=models.CharField(choices=BREAST_TUMOR_CLASSIFICATION_CHOICES,null=True,blank=True,max_length=500)
    benign_case_type=models.CharField(max_length=500,null=True,blank=True,choices=BENIGN_CASE_CHOICES)
    other_benign_case_type=models.TextField(null=True,blank=True)
    type_of_surgery = models.CharField(max_length=500, null=True, blank=True) 
    surgery_classification = models.CharField(max_length=500,choices=SURGERY_CLASSIFICATION_CHOICES, null=True,blank=True)
    bcs_type = models.CharField(max_length=500, choices=BCS_TYPE_CHOICES,null=True,blank=True)
    conventional_surgery_type = models.CharField(max_length=500,choices=CONVENTIONAL_SURGERY_CHOICES,null=True,blank=True)
    other_conventional_surgery_type = models.CharField(max_length=100, null=True, blank=True)
    weight_of_tumor_tissue_removed_cs = models.TextField(null=True, blank=True)
    volume_of_tissue_specimen_removed_cs = models.TextField(null=True, blank=True)
    volume_of_tumor_removed_cs = models.TextField(null=True, blank=True)
    oncoplastic_surgery_type = models.CharField(max_length=500,choices=ONCOPLASTIC_SURGERY_TYPE_CHOICES,null=True,blank=True)
    oncoplastic_breast_size = models.CharField(max_length=300,choices=BREAST_SIZE_CHOICES,null=True,blank=True)
    tumor_breast_ratio = models.CharField(max_length=200,choices=TUMOR_BREAST_RATIO_CHOICES,null=True,blank=True)
    ptosis_oncoplastic = models.CharField(max_length=500,choices=PTOSIS_CHOICES,null=True,blank=True)
    assessment_of_volume_to_be_replaced = models.CharField(max_length=1000, null=True, blank=True)
    type_of_resection = models.CharField(max_length=500,choices=RESECTION_TYPE_CHOICES,null=True,blank=True)
    resection_guidance = models.CharField(max_length=500,choices=RESECTION_GUIDANCE_CHOICES,null=True,blank=True)
    weight_of_tumor_tissue_removed_os = models.TextField(null=True, blank=True)
    volume_of_tissue_specimen_removed_os = models.TextField(null=True, blank=True)
    volume_of_tumor_removed_os = models.TextField(null=True, blank=True)
    type_of_local_tissue_rearrangement = models.CharField(max_length=1000, choices=LOCAL_TISSUE_REARRANGEMENT_CHOICES, null=True, blank=True)
    other_type_of_local_tissue = models.TextField(max_length=2000, null=True, blank=True)
    tm_type = models.CharField(max_length=500, choices=TM_TYPE_CHOICES, null=True, blank=True)
    plan = models.CharField(max_length=500, choices=PLAN_CHOICES, null=True, blank=True)
    nac_graft = models.CharField(max_length=200, choices=YES_NO_CHOICES, null=True, blank=True)
    technique_used_l2 = models.CharField(max_length=500, choices=TECHNIQUE_USED_L2_CHOICES, null=True, blank=True)
    simple_pedicle_type = models.CharField(max_length=500, choices=SIMPLE_PEDICLE_TYPE_CHOICES, null=True, blank=True)
    complex_tumor_filled_type = models.CharField(max_length=500, choices=COMPLEX_TUMOR_FILLED_TYPE_CHOICES, null=True, blank=True)
    type_of_complex_primary_pedicle = models.CharField(max_length=1000, choices=COMPLEX_PRIMARY_PEDICLE_TYPE_CHOICES, null=True, blank=True)
    complex_primary_others = models.CharField(max_length=2000, null=True, blank=True)
    type_of_complex_secondary_pedicle = models.CharField(max_length=1000, choices=COMPLEX_SECONDARY_PEDICLE_TYPE_CHOICES, null=True, blank=True)
    complex_secondary_others = models.CharField(max_length=2000, null=True, blank=True)
    nipple_areola_complex_bwt = models.CharField(max_length=500, choices=NAC_COMPLEX_CHOICES, null=True, blank=True)
    sternal_notch_to_nipple_distance_cms_sx = models.CharField(null=True, blank=True,max_length=50)
    reduction_mammoplasty = models.CharField(max_length=200, choices=YES_NO_CHOICES, null=True, blank=True)
    technique_used_l2_bwtt = models.CharField(max_length=500, choices=TECHNIQUE_USED_L2_CHOICES, null=True, blank=True)
    skin_incision_bwot = models.CharField(null=True, blank=True,max_length=500,choices=SKIN_INICISION_CHOICES)
    pedicle_used_bwot = models.CharField(max_length=500, choices=PEDICLE_USED_BWOT_CHOICES, null=True, blank=True)
    nac_no_tumor = models.CharField(max_length=500, choices=NAC_COMPLEX_CHOICES, null=True, blank=True)
    drains_used = models.CharField(max_length=500, choices=YES_NO_CHOICES, null=True, blank=True)
    pf_used_type = models.CharField(max_length=500, choices=PF_USED_TYPE_CHOICES, null=True, blank=True)
    dual_flap = models.CharField(max_length=1000, null=True, blank=True)
    multiple_flap = models.CharField(max_length=1000, null=True, blank=True)
    no_of_flaps = models.CharField(max_length=100, null=True, blank=True)
    no_of_perforators_used = models.CharField(max_length=100, null=True, blank=True)
    s_m_arterial_flap = models.CharField(max_length=500, choices=S_M_FLAP_CHOICES, null=True, blank=True)
    size_of_flaps_cms = models.CharField(max_length=200, null=True, blank=True)
    weight_of_flap_gms = models.CharField(max_length=200, null=True, blank=True)
    flap_vascularity_assessed_by = models.CharField(max_length=500, choices=FLAP_VASCULARITY_CHOICES, null=True, blank=True)
    flap_vascularity_others = models.CharField(max_length=1000, null=True, blank=True)
    flap_assessment = models.CharField(max_length=500, choices=FLAP_ASSESSMENT_CHOICES, null=True, blank=True)
    tumor_distance_from_nipple_sx = models.CharField(max_length=200, null=True, blank=True)
    distance_from_im_crease_lower_quadrant_tumor_sx = models.CharField(max_length=200, null=True, blank=True)
    tethering_skin = models.CharField(max_length=500, choices=YES_NO_CHOICES, null=True, blank=True)
    other_pf_sx_details = models.CharField(max_length=2000, null=True, blank=True)
    icg_perf = models.CharField(max_length=300, choices=YES_NO_CHOICES, null=True, blank=True)
    perfusion_percentage = models.CharField(max_length=200, null=True, blank=True)
    type_of_incision = models.CharField(null=True, blank=True,choices=SKIN_INICISION_CHOICES) 
    enter_the_data_if_any_other_incision_is_given = models.CharField(max_length=1000, null=True, blank=True)
    type_of_contralateral_symmetrisation_surgery = models.CharField(max_length=500, choices=SYM_SURGERY_CHOICES, null=True, blank=True)
    type_of_contralateral_symmetrisation_others = models.CharField(max_length=1000, null=True, blank=True)
    wt_vol_of_tissue_specimen_removed_gms_cc = models.CharField(max_length=500, null=True, blank=True)
    nodes_palpable = models.CharField(max_length=300, choices=YES_NO_CHOICES, null=True, blank=True)
    sentinel_lymph_node_biopsy_guided_by = models.CharField(max_length=400, choices=SLNB_GUIDED_CHOICES, null=True, blank=True)
    sample_sent_for_frozen_biopsy = models.CharField(max_length=1000, null=True, blank=True)
    nodes_fnac_done = models.CharField(max_length=300, choices=YES_NO_CHOICES, null=True, blank=True)
    nodes_fnac_status = models.CharField(max_length=300, choices=FNAC_STATUS_CHOICES, null=True, blank=True)
    nodes_excised = models.CharField(null=True, blank=True,choices=NODES_EXCISED_CHOICES,max_length=30) 
    nodes_excised_others = models.CharField(max_length=1000, null=True, blank=True)
    palpable_nodes_excised = models.CharField(max_length=100, null=True, blank=True)
    palpable_nodes_positive = models.CharField(max_length=100, null=True, blank=True)
    sentinel_nodes_excised = models.CharField(max_length=100, null=True, blank=True)
    sentinel_nodes_positive = models.CharField(max_length=100, null=True, blank=True)
    axillary_nodes_excised = models.CharField(max_length=100, null=True, blank=True)
    axillary_nodes_positive = models.CharField(max_length=100, null=True, blank=True)
    other_nodes_excised = models.CharField(max_length=100, null=True, blank=True)
    other_nodes_positive = models.CharField(max_length=100, null=True, blank=True)
    levels_of_lymph_nodes_excised = models.CharField(max_length=1000,null=True, blank=True,choices=LYMPH_NODES_EXCISED_CHOICES)
    method_of_labelling_sentinel_node = models.CharField(max_length=1500,choices=METHOD_OF_LABELLING_CHOICES,null=True,blank=True)
    sentinel_label_others = models.CharField(max_length=2000, null=True, blank=True)
    drain_insertion = models.CharField(max_length=300,choices=YES_NO_CHOICES,null=True,blank=True)
    specimen_mammography_done = models.CharField(max_length=300,choices=YES_NO_CHOICES,null=True,blank=True)
    cosmetic_score_lt_breast = models.CharField(max_length=300,choices=COSMETIC_SCORE_CHOICES,null=True,blank=True)
    cosmetic_score_rt_breast = models.CharField(max_length=300,choices=COSMETIC_SCORE_CHOICES,null=True,blank=True)
    hospital_stay_duration_days = models.CharField(max_length=100, null=True, blank=True)
    complications = models.CharField(max_length=200, choices=COMPLICATION_CHOICES, null=True, blank=True)
    date_of_complications_reported = models.DateField(null=True, blank=True)
    type_of_post_surgery_complication = models.CharField(null=True, blank=True,choices=POST_SURGERY_COMPLICATION_CHOICES,max_length=500)
    post_surgery_complication_grade = models.CharField(null=True, blank=True,choices=POST_SURGERY_COMPLICATION_GRADE_CHOICES,max_length=500)
    complication_category = models.CharField(max_length=200, choices=COMPLICATION_CATEGORY_CHOICES, null=True, blank=True)
    treatment_type = models.CharField(max_length=300,choices=TREATMENT_TYPE_CHOICES,null=True,blank=True)
    treatment_for_post_surgery_complication = models.TextField(null=True,blank=True)
    reexcision_or_immediate_resurgery = models.CharField(max_length=300,choices=COMPLICATION_CHOICES,null=True,blank=True)
    comments = models.TextField(null=True,blank=True)

class genetics(models.Model):
    patient_id = models.ForeignKey(PatientBasicInfo, on_delete=models.CASCADE)
    gen_db_id=models.AutoField(primary_key=True)
    file_number=models.CharField(max_length=50,blank=True,null=True)
    patient_name=models.TextField(null=True,blank=True)
    gender=models.TextField(null=True,blank=True)
    age_of_diagnosis=models.TextField(null=True,blank=True)
    subtype=models.TextField(null=True,blank=True)
    report_id=models.CharField(max_length=50,null=True,blank=True)
    breast_cancer_treatment_stage=models.TextField(null=True,blank=True)
    indication_test=models.TextField(null=True,blank=True)
    pre_test_counsell_y_n=models.TextField(null=True,blank=True)
    counselling_date=models.DateField(null=True,blank=True)
    sample_collection_date=models.DateField(null=True,blank=True)
    test_report_date=models.DateField(null=True,blank=True)
    test_centre_1=models.TextField(null=True,blank=True)
    test_type_1=models.TextField(null=True,blank=True)
    test_id=models.CharField(max_length=50,null=True,blank=True)
    consent_test=models.TextField(null=True,blank=True)
    mutated_genes=models.TextField(null=True,blank=True)
    pathogenic_mutation_y_n=models.TextField(null=True,blank=True)
    pathogenic_mutated_gene=models.TextField(null=True,blank=True)
    post_test_counselling_requirement_y_n_p=models.TextField(null=True,blank=True)
    date_post_counselling=models.TextField(null=True,blank=True)
    primary_cancer_diagnosis=models.TextField(null=True,blank=True)
    sample_type=models.TextField(null=True,blank=True)
    project_yes_no=models.TextField(null=True,blank=True)
    comments=models.TextField(null=True,blank=True)
    file_path_reports=models.TextField(null=True,blank=True)
    pedigree_register=models.TextField(null=True,blank=True)
    cascade_id=models.TextField(null=True,blank=True)
    gene_mutated=models.TextField(null=True,blank=True)
    chromosome_genomice_coord=models.TextField(null=True,blank=True)
    cdna_change=models.TextField(null=True,blank=True)
    protein_hugo=models.TextField(null=True,blank=True)
    region_affected=models.TextField(null=True,blank=True)
    type_mutation=models.TextField(null=True,blank=True)
    zygosity=models.TextField(null=True,blank=True)
    primary_classification=models.TextField(null=True,blank=True)
    mrna_reference=models.TextField(null=True,blank=True)
    reclassification_y_n=models.TextField(null=True,blank=True)
    reclassified_class=models.TextField(null=True,blank=True)
    reclassified_report_date=models.DateField(blank=True,null=True)
    test_centre_2=models.TextField(null=True,blank=True)
    test_type_2=models.TextField(null=True,blank=True)
    test_code=models.TextField(null=True,blank=True)
    genes=models.TextField(null=True,blank=True)
    secondary_genes=models.TextField(null=True,blank=True)
    sequencing_type=models.TextField(null=True,blank=True)
    data_versions=models.TextField(null=True,blank=True)
    index_cascade_relationship_degree=models.TextField(null=True,blank=True)
    index_cascade_relationship=models.TextField(null=True,blank=True)
    index_cascade_relationship_maternal_paternal=models.TextField(null=True,blank=True)
    family_history_cancer=models.TextField(null=True,blank=True)

class Radiology(models.Model):
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    radiology_id = models.AutoField(primary_key=True)
    followup_id = models.TextField(blank=True, null=True)
    surgery_id = models.TextField(blank=True, null=True)
    file_no = models.TextField(blank=True, null=True)
    patient_name = models.TextField(blank=True, null=True)
    surgery_date=models.DateField(blank=True, null=True)
    lesion_location = models.TextField(blank=True, null=True)
    pre_and_post_surgery = models.TextField(blank=True, null=True)
    tomography_y_n = models.TextField(blank=True, null=True)
    modality = models.TextField(blank=True, null=True)
    mammography = models.TextField(blank=True, null=True)
    mammography_date = models.DateField(blank=True, null=True)
    mammography_place = models.TextField(blank=True, null=True)
    mammography_indication = models.TextField(blank=True, null=True)
    mammography_breast = models.TextField(blank=True, null=True)
    mammography_mass_number = models.TextField(blank=True, null=True)
    mammography_mass_location_1 = models.TextField(blank=True, null=True)
    mammography_mass_location_2 = models.TextField(blank=True, null=True)
    mammography_mass_shape = models.TextField(blank=True, null=True)
    mammography_mass_margin = models.TextField(blank=True, null=True)
    mammography_mass_nipple_cm = models.TextField(blank=True, null=True)
    mammography_mass_size = models.TextField(blank=True, null=True)
    mammography_mass_size_unit = models.TextField(blank=True, null=True)
    mammography_calcification_number = models.TextField(blank=True, null=True)
    mammography_calcification_location = models.TextField(blank=True, null=True)
    mammography_calcification_type = models.TextField(blank=True, null=True)
    mammography_calcification_comments = models.TextField(blank=True, null=True)
    mammography_skin_involvement = models.TextField(blank=True, null=True)
    density_on_mmg = models.TextField(blank=True, null=True)
    mammography_node_description = models.TextField(blank=True, null=True)
    mammography_node_size = models.TextField(blank=True, null=True)
    mammography_node_size_unit = models.TextField(blank=True, null=True)
    mammography_birad = models.TextField(blank=True, null=True)
    mammography_impression = models.TextField(blank=True, null=True)
    sonography_status = models.TextField(blank=True, null=True)
    sono_date = models.DateField(blank=True, null=True)
    sono_breast = models.TextField(blank=True, null=True)
    sono_mass = models.TextField(blank=True, null=True)
    sono_mass_number = models.TextField(blank=True, null=True)
    sono_mass_location_1 = models.TextField(blank=True, null=True)
    sono_mass_location_2 = models.TextField(blank=True, null=True)
    sono_mass_clock_1 = models.TextField(blank=True, null=True)
    sono_mass_clock_2 = models.TextField(blank=True, null=True)
    sono_mass_shape = models.TextField(blank=True, null=True)
    sono_mass_margin = models.TextField(blank=True, null=True)
    sono_mass_echo = models.TextField(blank=True, null=True)
    sono_mass_size = models.TextField(blank=True, null=True)
    sono_mass_size_unit = models.TextField(blank=True, null=True)
    sono_calc = models.TextField(blank=True, null=True)
    sono_calc_type = models.TextField(blank=True, null=True)
    sono_vascularity = models.TextField(blank=True, null=True)
    sono_birad = models.TextField(blank=True, null=True)
    sono_node_description = models.TextField(blank=True, null=True)
    sono_node_size = models.TextField(blank=True, null=True)
    sono_node_size_unit = models.TextField(blank=True, null=True)
    sono_impression = models.TextField(blank=True, null=True)
    cem = models.TextField(blank=True, null=True)
    diagnostic_cem_yes_no = models.TextField(blank=True, null=True)
    post_nast_cem_yes_no = models.TextField(blank=True, null=True)
    cem_date = models.DateField(blank=True, null=True)
    cem_place = models.TextField(blank=True, null=True)
    cem_indication = models.TextField(blank=True, null=True)
    cem_breast = models.TextField(blank=True, null=True)
    cem_mass_number = models.TextField(blank=True, null=True)
    cem_mass_location_1 = models.TextField(blank=True, null=True)
    cem_mass_location_2 = models.TextField(blank=True, null=True)
    cem_mass_clock_1 = models.TextField(blank=True, null=True)
    cem_mass_clock_2 = models.TextField(blank=True, null=True)
    cem_mass_shape = models.TextField(blank=True, null=True)
    cem_mass_margin = models.TextField(blank=True, null=True)
    cem_mass_nipple_cm = models.TextField(blank=True, null=True)
    cem_mass_size = models.TextField(blank=True, null=True)
    cem_mass_size_unit = models.TextField(blank=True, null=True)
    cem_calcification_number = models.TextField(blank=True, null=True)
    cem_calcification_location = models.TextField(blank=True, null=True)
    cem_calcification_type = models.TextField(blank=True, null=True)
    cem_calcification_comments = models.TextField(blank=True, null=True)
    cem_skin_involvement = models.TextField(blank=True, null=True)
    cem_node_description = models.TextField(blank=True, null=True)
    cem_node_size = models.TextField(blank=True, null=True)
    cem_node_size_unit = models.TextField(blank=True, null=True)
    cem_birad = models.TextField(blank=True, null=True)
    cem_impression = models.TextField(blank=True, null=True)
    longest_dimension_pre_nact = models.TextField(blank=True, null=True)
    longest_dimension_unit = models.TextField(blank=True, null=True)
    radiology_lesion_size_from = models.TextField(blank=True, null=True)
    ct = models.TextField(blank=True, null=True)
    nodal_burden = models.TextField(blank=True, null=True)
    cn = models.TextField(blank=True, null=True)
    clinical_stage = models.TextField(blank=True, null=True)
    radiological_focality = models.TextField(blank=True, null=True)
    pre_op_wire_localisation_yes_no = models.TextField(blank=True, null=True)
    pet_scan_date = models.DateField(blank=True, null=True)
    pet_general_findings = models.TextField(blank=True, null=True)
    pet_impression = models.TextField(blank=True, null=True)
    pet_recurrence_yes_no = models.TextField(blank=True, null=True)
    pet_distant_metastasis = models.TextField(blank=True, null=True)
    pet_breast_nodes_description = models.TextField(blank=True, null=True)
    mri_status = models.TextField(blank=True, null=True)
    date_mri = models.DateField(blank=True, null=True)
    accession_number_mri = models.TextField(blank=True, null=True)
    mri_breast = models.TextField(blank=True, null=True)
    fibroglandular_tissue_mri = models.TextField(blank=True, null=True)
    background_paranchymal_enhancement_level_mri = models.TextField(blank=True, null=True)
    background_paranchymal_enhancement_symmetry_mri = models.TextField(blank=True, null=True)
    focus_mri = models.TextField(blank=True, null=True)
    mass_mri = models.TextField(blank=True, null=True)
    number_mass_mri = models.TextField(blank=True, null=True)
    mass_location_mri = models.TextField(blank=True, null=True)
    mass_shape_mri = models.TextField(blank=True, null=True)
    mass_margin_mri = models.TextField(blank=True, null=True)
    mass_internal_enhancement_char_mri = models.TextField(blank=True, null=True)
    asso_features_nipple_retraction_mri = models.TextField(blank=True, null=True)
    asso_features_nipple_invasion_mri = models.TextField(blank=True, null=True)
    asso_features_skin_retraction_mri = models.TextField(blank=True, null=True)
    asso_features_skin_thickening_mri = models.TextField(blank=True, null=True)
    asso_features_axillary_adenopathy_mri = models.TextField(blank=True, null=True)
    asso_features_pectoralismuscle_invasion_mri = models.TextField(blank=True, null=True)
    asso_features_chestwall_invasion_mri = models.TextField(blank=True, null=True)
    asso_features_architectural_distortion_mri = models.TextField(blank=True, null=True)
    asso_features_skin_invasion_mri = models.TextField(blank=True, null=True)
    fat_lesion_mri = models.TextField(blank=True, null=True)
    kinetics_initial_mri = models.TextField(blank=True, null=True)
    kinetics_delayed_mri = models.TextField(blank=True, null=True)
    non_enhanced_features_mri = models.TextField(blank=True, null=True)
    implant_mri = models.TextField(blank=True, null=True)
    lesion_mri = models.TextField(blank=True, null=True)
    lesion_location_mri = models.TextField(blank=True, null=True)
    lesion_depth_mri = models.TextField(blank=True, null=True)
    lesion_size_mri = models.TextField(blank=True, null=True)
    distancefromskin_mri = models.TextField(blank=True, null=True)
    distancefrompectmaj_mri = models.TextField(blank=True, null=True)
    mri_birad = models.TextField(blank=True, null=True)
    radiology_workup_mammogram = models.TextField(blank=True, null=True)
    radiology_workup_usg = models.TextField(blank=True, null=True)
    radiology_workup_cesm = models.TextField(blank=True, null=True)
    radiology_workup_petct = models.TextField(blank=True, null=True)
    radiology_workup_mri = models.TextField(blank=True, null=True)
    radiology_workup_ctscan = models.TextField(blank=True, null=True)
    radiology_workup_other = models.TextField(blank=True, null=True)
    radiology_workup_comments = models.TextField(blank=True, null=True)
    comments = models.TextField(blank=True, null=True)



# class surgery(models.Model):

#     TUMOR_CLASSIFICATION_CHOICES = [
#         	('malignantlb', 'Malignant - Left Breast'),
#         	('benignlb', 'Benign - Left Breast'),
#         	('malignantrb', 'Malignant - Right Breast'),
#         	('benignrb', 'Benign - Right Breast'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     HOSPITAL_CHOICES = [
#         	('jehangir_hospital', 'Jehangir Hospital'),
#         	('ruby_hall_clinic', 'Ruby Hall Clinic'),
#         	('oyester&pearl', 'Oyester & Pearl'),
#         	('others', 'Others'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     YES_NO_DATA_CHOICES = [
#         	('yes', 'Yes'),
#         	('no', 'No'),
#         	('data_not_available', 'Data Not Available'),
#     	]

#     BREAST_SIDE_CHOICES = [
#         	('left', 'Left'),
#         	('right', 'Right'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     LESION_CATEGORY_CHOICES = [
#         	('unilateral', 'Unilateral'),
#         	('bilateral', 'Bilateral'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     QUADRANT_CHOICES = [
#         	('uoq', 'UOQ'),
#         	('uiq', 'UIQ'),
#         	('loq', 'LOQ'),
#         	('liq', 'LIQ'),
#         	('cq', 'CQ'),
#         	('uq', 'UQ'),
#         	('lq', 'LQ'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     BENIGN_CASE_TYPE_CHOICES = [
#         	('fibroadenomas', 'Fibroadenomas'),
#         	('cysts', 'Cysts'),
#         	('intraductal_papilloma', 'Intraductal Papilloma'),
#         	('breast_abscess', 'Breast Abscess'),
#         	('duct_ectasia', 'Duct Ectasia'),
#         	('phyllodes_tumors', 'Phyllodes Tumors'),
#         	('fat_necrosis', 'Fat Necrosis'),
#         	('mastitis', 'Mastitis'),
#         	('adenosis', 'Adenosis'),
#         	('hyperplasia', 'Hyperplasia (Ductal or Lobular)'),
#         	('others', 'Others'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     SURGERY_TYPE_CHOICES = [
#         	('mastectomy', 'Mastectomy'),
#        	 	('total_reconstruction', 'Total Reconstruction'),
#         	('prophylactic_contralateral_mastectomy', 'Prophylactic Contralateral Mastectomy'),
#     	]

#     SURGERY_CLASSIFICATION_CHOICES = [
#         	('mastectomy', 'Mastectomy'),
#         	('mastectomy+implant_based_reconstruction', 'Mastectomy + Implant Based Reconstruction'),
#         	('mastectomy+autologous_reconstruction', 'Mastectomy + Autologous (Flap Based) Reconstruction'),
#         	('mastectomy+implant+flap_based_reconstruction', 'Mastectomy + Implant + Flap Based Reconstruction'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     MASTECTOMY_TYPE_CHOICES = [
#         	('mrm', 'MRM'),
#         	('nac_sparing', 'NAC Sparing'),
#         	('simple_mastectomy', 'Simple Mastectomy'),
#         	('skin_sparing', 'Skin Sparing'),
#         	('skin_reducing', 'Skin Reducing'),
#         	('salvage_mastectomy', 'Salvage Mastectomy'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     BREAST_SIZE_CHOICES = [
#         	('extra_small', 'Extra Small'),
#        	 	('small', 'Small'),
#         	('medium', 'Medium'),
#         	('large', 'Large'),
#         	('xl', 'XL'),
#         	('xxl', 'XXL'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     QUADRANT_CHOICES = [
#         	('uoq', 'UOQ'),
#         	('uiq', 'UIQ'),
#         	('loq', 'LOQ'),
#         	('liq', 'LIQ'),
#         	('cq', 'CQ'),
#         	('uq', 'UQ'),
#         	('lq', 'LQ'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#    	]

#     WHOLE_BREAST_CHOICES = [
#         	('implant_based_reconstruction', 'Implant Based Reconstruction'),
#         	('autologous_reconstruction', 'Autologous(Flap Based) Reconstruction'),
#         	('implant+flap_based_reconstruction', 'Implant+Flap Based Reconstruction'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]
    
#     IMPLANT_TYPE_CHOICES = [
#         	('fixed_volume', 'Fixed Volume'),
#         	('dual_lumen', 'Dual Lumen'),
#         	('others', 'Others'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     IMPLANT_TEXTURE_CHOICES = [
#         	('smooth', 'Smooth'),
#         	('textured', 'Textured'),
#         	('micro_textured', 'Micro-textured'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     IMPLANT_MATERIAL_CHOICES = [
#         	('polyurethane', 'Polyurethane'),
#         	('silicon', 'Silicon'),
#         	('others', 'Others'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#    	]

#     IMPLANT_SLING_CHOICES = [
#         	('non_sling_conventional', 'Non-Sling Conventional IBRS'),
#         	('sling_alds', 'Sling ALDS'),
#         	('a_alds', 'A-ALDS'),
#         	('data_not_available', 'Data Not Available'),
#         	('not_applicable', 'Not Applicable'),
#     	]

#     TYPE_OF_FLAP_CHOICES = [
#     		('ld', 'LD'),
#     		('diep', 'DIEP'),
#     		('others', 'Others'),
#     		('data_not_available', 'Data not available'),
#     		('not_applicable', 'Not applicable'), 
#  	]

#     FLAP_VASCULARITY_CHOICES = [
#     		('icg', 'ICG'),
#     		('others', 'Others'),
#     		('data_not_available', 'Data not available'),
#     		('not_applicable', 'Not applicable'), 
#  	    ]

#     FLAP_ASSESSMENT_CHOICES = [
#     		('good', 'Good'),
#     		('fair', 'Fair'),
#     		('poor', 'Poor'),
#     		('data_not_available', 'Data not available'),
#     		('not_applicable', 'Not applicable'), 
#  	    ]
#     COMBINATION_FLAPS_CHOICES = [
#         ("LD + Implant", "LD + Implant"),
#         ("Extended LD + Implant", "Extended LD + Implant"),
#         ("PF + Implant", "PF + Implant"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     PERFORATOR_FLAP_CHOICES = [
#         ("Thoraco-Epigastric Flap", "Thoraco-Epigastric Flap"),
#         ("LICAP", "LICAP"),
#         ("AICAP", "AICAP"),
#         ("MICAP", "MICAP"),
#         ("LTAP", "LTAP"),
#         ("TDAP", "TDAP"),
#         ("Dual Flap", "Dual Flap"),
#         ("Multiple/ Combination Flap", "Multiple/ Combination Flap"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     COMBINATION_TYPE_CHOICES = [
#         ("Single", "Single"),
#         ("Multiple", "Multiple"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     VASCULARITY_CHOICES = [
#         ("icg", "ICG"),
#         ("others", "Others"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     FLAP_ASSESSMENT_CHOICES = [
#         ("good", "Good"),
#         ("fair", "Fair"),
#         ("poor", "Poor"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     IMPLANT_TYPE_CHOICES = [
#         ("fixed_volume", "Fixed Volume"),
#         ("dual_lumen", "Dual Lumen"),
#         ("others", "Others"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     IMPLANT_TEXTURE_CHOICES = [
#         ("smooth", "Smooth"),
#         ("textured", "Textured"),
#         ("micro_textured", "Micro-textured"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     IMPLANT_MATERIAL_CHOICES = [
#         ("polyurethane", "Polyurethane"),
#         ("silicon", "Silicon"),
#         ("others", "Others"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     IMPLANT_SLING_CHOICES = [
#         ("non_sling_conventional", "Non-Sling Conventional IBRS"),
#         ("sling_alds", "Sling ALDS"),
#         ("a_alds", "A-ALDS"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]
#     ICG_DONE_CHOICES = [
#     ('yes', 'Yes'),
#     ('no', 'No'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     INCISION_TYPE_CHOICES = [
#     ('Inframmary mammary fold incision', 'Inframmary mammary fold incision'),
#     ('Wise Pattern', 'Wise Pattern'),
#     ('Lateral Fold', 'Lateral Fold / Lateral Crease'),
#     ('Transverse Oblique', 'Transverse Oblique'),  
#     ('Circum Areolar Margin', 'Circum Areolar (At Areolar Margin)'),
#     ('Oblique Supra', 'Oblique with Supra-areolar'),
#     ('Circum Areolar Away', ' Circum Areolar (Away From Margin)'),
#     ('Radial', 'Radial'),
#     ('Oblique', 'Oblique'),
#     ('Vertical Scar', 'Vertical Scar'),
#     ('Axillary', 'Axillary'),
#     ('Others', 'Others'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     SYMMETRY_SURGERY_CHOICES = [
#     ('Implant', 'Implant'),
#     ('Reduction Mammoplasty', 'Reduction Mammoplasty'),
#     ('Mastopexy', 'Mastopexy'),
#     ('None', 'None'),
#     ('others', 'Others'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     TECHNIQUE_CHOICES = [
#     ('Uni Pedicle', 'Uni Pedicle'),
#     ('Dual Pedicle', 'Dual Pedicle'),
#     ('Round Block Technique', 'Round Block Technique'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     SKIN_INCISION_CHOICES = [
#     ('Inframammary', 'Inframammary Fold Incision'),
#     ('Wise Pattern', 'Wise Pattern'),
#     ('Lateral Fold', 'Lateral Fold / Lateral Crease'),
#     ('Transverse Oblique', 'Transverse Oblique'),  
#     ('Circum Areolar Margin', 'Circum Areolar (At Areolar Margin)'),
#     ('Oblique Supra', 'Oblique with Supra-areolar'),
#     ('Circum Areolar Away', ' Circum Areolar (Away From Margin)'),
#     ('Radial', 'Radial'),
#     ('Oblique', 'Oblique'),
#     ('Vertical Scar', 'Vertical Scar'),
#     ('Axillary', 'Axillary'),
#     ('Others', 'Others'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     PEDICLES_USED_CHOICES = [
#     ('IL-NAC', 'IL-NAC'),
#     ('ILCP-NAC', 'ILCP-NAC'),
#     ('ILP-NAC', 'ILP-NAC'),
#     ('IMP-NAC', 'IMP-NAC'),  
#     ('IP-NAC', 'IP-NAC'),
#     ('LP-NAC', 'LP-NAC'),
#     ('MP-NAC', 'MP-NAC'),
#     ('SLP-NAC', 'SLP-NAC'),
#     ('SMP-NAC', 'SMP-NAC'),
#     ('SP-NAC', 'SP-NAC'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     NIPPLEAREOLA_CHOICES = [
#     ('nac_graft', 'NAC Graft'),
#     ('re_positioning', 'Re-positioning'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#  ]

#     DRAINS_USED_CHOICES = [
#     ('yes', 'Yes'),
#     ('no', 'No'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#     ]
#     MASTECTOMY_TYPE_CHOICES = [
#     ('mrm', 'MRM'),
#     ('nac_sparing', 'NAC Sparing'),
#     ('simple_mastectomy', 'Simple Mastectomy'),
#     ('skin_sparing', 'Skin Sparing'),
#     ('skin_reducing', 'Skin Reducing'),
#     ('salvage_mastectomy', 'Salvage Mastectomy'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#     ]

#     BREAST_SIZE_CHOICES = [
#     ('extra small', 'Extra Small'),
#     ('small', 'Small'),
#     ('medium', 'Medium'),
#     ('large', 'Large'),
#     ('xl', 'XL'),
#     ('xxl', 'XXL'),
#     ('data_not_available', 'Data not available'),
#     ('not_applicable', 'Not applicable'),  
#     ]
#     YES_NO_DNA_NA = [
#         ('yes', 'Yes'),
#         ('no', 'No'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     FNAC_STATUS = [
#         ('positive', 'Positive'),
#         ('negative', 'Negative'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     SLNB_GUIDED_BY = [
#         ('palpation', 'Palpation'),
#         ('usg', 'USG Guided'),
#         ('marker', 'Marker Guided - TAD'),
#         ('stryker', 'Stryker Camera Guided'),
#         ('blue_dye', 'Blue Dye'),
#         ('gamma_probe', 'Radioisotope Guided (Gamma Probe)'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     SENTINEL_LABEL = [
#         ('icg', 'ICG (Fluorescence)'),
#         ('blue_dye', 'Blue Dye'),
#         ('icg+blue dye', 'ICG + Blue Dye'),
#         ('not_done', 'Not Done'),
#         ('others', 'Others'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     COSMETIC_SCORE = [
#         ('excellent', 'Excellent (9–10)'),
#         ('good', 'Good (6–8)'),
#         ('fair', 'Fair (4–5)'),
#         ('poor', 'Poor (0–3)'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     LYMPH_LEVELS = [
#         ('I', 'Level I'),
#         ('II', 'Level II'),
#         ('III', 'Level III'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     NODES_EXCISED_CHOICES = [
#         ('palpable_node', 'Palpable Node'),
#         ('sentinel_node', 'Sentinel Node'),
#         ('axillary_node', 'Axillary Node'),
#         ('others', 'Others'),
#         ('data_not_available', 'Data Not Available'),
#         ('not_applicable', 'Not Applicable'),
#     ]

#     COMPLICATION_TYPE_CHOICES = [
#         ("seroma", "Seroma"),
#         ("minor_wound_dehiscence", "Minor wound dehiscence"),
#         ("flap_necrosis", "Flap Necrosis"),
#         ("haematoma", "Haematoma"),
#         ("surgical_site_infection", "Surgical Site Infection"),
#         ("delayed_wound_healing", "Delayed Wound Healing"),
#         ("lymphoedema", "Lymphoedema"),
#         ("nausea", "Nausea"),
#         ("fever", "Fever"),
#         ("pain", "Pain"),
#         ("single_organ_dysfunction", "Single Organ Dysfunction"),
#         ("multi_organ_dysfunction", "Multi Organ Dysfunction"),
#         ("others", "Others"),
#         ("multiple_complications", "Multiple Complications"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     COMPLICATION_GRADE_CHOICES = [
#         ("grade i - any deviation from the normal postoperative course without the need for pharmacological treatment or surgical, endoscopic, and radiological interventions. this grade also includes wound infections opened at the bedside. allowed therapies include: medications to reduce symptoms (such as nausea, fever, pain); electrolytes; physiotherapy.", "GRADE I - ANY DEVIATION FROM THE NORMAL POSTOPERATIVE COURSE WITHOUT THE NEED FOR PHARMACOLOGICAL TREATMENT OR SURGICAL, ENDOSCOPIC, AND RADIOLOGICAL INTERVENTIONS. THIS GRADE ALSO INCLUDES WOUND INFECTIONS OPENED AT THE BEDSIDE. ALLOWED THERAPIES INCLUDE: MEDICATIONS TO REDUCE SYMPTOMS (SUCH AS NAUSEA, FEVER, PAIN); ELECTROLYTES; PHYSIOTHERAPY."),
#         ("grade ii - requiring pharmacological treatment with drugs other than such allowed for grade i complications. blood transfusions and total parenteral nutrition (tpn) are also included. treatment can include: blood transfusions; iv iron; tpn; antibiotics.", "GRADE II - REQUIRING PHARMACOLOGICAL TREATMENT WITH DRUGS OTHER THAN SUCH ALLOWED FOR GRADE I COMPLICATIONS. BLOOD TRANSFUSIONS AND TOTAL PARENTERAL NUTRITION (TPN) ARE ALSO INCLUDED. TREATMENT CAN INCLUDE: BLOOD TRANSFUSIONS; IV IRON; TPN; ANTIBIOTICS."),
#         ("grade iiia - requiring surgical, endoscopic or radiological intervention. [intervention not under general anesthesia]", "GRADE IIIA - REQUIRING SURGICAL, ENDOSCOPIC OR RADIOLOGICAL INTERVENTION. [INTERVENTION NOT UNDER GENERAL ANESTHESIA]"),
#         ("grade iiib - requiring surgical, endoscopic or radiological intervention. [intervention under general anesthesia]", "GRADE IIIB - REQUIRING SURGICAL, ENDOSCOPIC OR RADIOLOGICAL INTERVENTION. [INTERVENTION UNDER GENERAL ANESTHESIA]"),
#         ("grade iva - life-threatening complication (including those affecting the brain) requiring intensive care management. [single organ dysfunction (including dialysis)]", "GRADE IVA - LIFE-THREATENING COMPLICATION (INCLUDING THOSE AFFECTING THE BRAIN) REQUIRING INTENSIVE CARE MANAGEMENT. [SINGLE ORGAN DYSFUNCTION (INCLUDING DIALYSIS)]"),
#         ("grade ivb - life-threatening complication (including those affecting the brain) requiring intensive care management. [multi organ dysfunction]", "GRADE IVB - LIFE-THREATENING COMPLICATION (INCLUDING THOSE AFFECTING THE BRAIN) REQUIRING INTENSIVE CARE MANAGEMENT. [MULTI ORGAN DYSFUNCTION]"),
#         ("grade v - death of a patient", "GRADE V - DEATH OF A PATIENT"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     COMPLICATION_CATEGORY_CHOICES = [
#         ("minor", "Minor"),
#         ("major", "Major"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     TREATMENT_TYPE_CHOICES = [
#         ("surgical", "Surgical"),
#         ("non_surgical", "Non-Surgical"),
#         ("data_not_available", "Data Not Available"),
#         ("not_applicable", "Not Applicable"),
#     ]

#     RE_EXCISION_CHOICES = [
#         ("yes", "Yes"),
#         ("no", "No"),
#         ("data_not_available", "Data Not Available"),
#     ]
#     patient_id = models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
#     mastectomy_id = models.PositiveBigIntegerField(unique=True,primary_key=True)
#     breast_tumor_classification = models.CharField(choices=TUMOR_CLASSIFICATION_CHOICES,max_length=200, blank=True, null=True)
#     hospital_oncosurgery = models.CharField(max_length=100, choices=HOSPITAL_CHOICES, blank=True, null=True)
#     hospital_oncosurgery_others = models.TextField(max_length=100, blank=True, null=True)
#     oncosurgery_date_of_surgery = models.DateField(blank=True, null=True)
#     oncosurgery_anaesthetist_name = models.TextField(max_length=250, blank=True, null=True)
#     oncosurgery_diagnosis = models.TextField(max_length=100, blank=True, null=True)
#     oncosurgery_past_breast_surgical_history = models.CharField(max_length=50, choices=YES_NO_DATA_CHOICES, blank=True, null=True)
#     oncosurgery_past_breast_surgical_history_details = models.TextField(max_length=255, blank=True, null=True)
#     oncosurgery_surgery_notes = models.TextField(blank=True, null=True)
#     breast_with_tumor_location_of_lesion = models.CharField(max_length=100, choices=BREAST_SIDE_CHOICES, blank=True, null=True)
#     breast_without_tumor = models.CharField(max_length=50, choices=BREAST_SIDE_CHOICES, blank=True, null=True)
#     location_of_lesion_category = models.CharField(max_length=50, choices=LESION_CATEGORY_CHOICES, blank=True, null=True)
#     lesion_1_quadrant_location = models.CharField(max_length=200, choices=QUADRANT_CHOICES, blank=True, null=True)
#     lesion_2_quadrant_location = models.CharField(max_length=200, choices=QUADRANT_CHOICES, blank=True, null=True)
#     clock_position_of_lesion_1 = models.TextField(max_length=50, blank=True, null=True)
#     clock_position_of_lesion_2 = models.TextField(max_length=50, blank=True, null=True)
#     benign_case_type = models.CharField(max_length=50, choices=BENIGN_CASE_TYPE_CHOICES, blank=True, null=True)
#     benign_case_type_others = models.TextField(max_length=100, blank=True, null=True)
#     surgery_type = models.CharField(max_length=100, choices=SURGERY_TYPE_CHOICES, blank=True, null=True)
#     surgery_classification = models.CharField(max_length=100, choices=SURGERY_CLASSIFICATION_CHOICES, blank=True, null=True)
#     mastectomy_type = models.CharField(max_length=200, choices=MASTECTOMY_TYPE_CHOICES, blank=True, null=True)
#     mastectomy_breast_size = models.CharField(max_length=50, choices=BREAST_SIZE_CHOICES, blank=True, null=True)
#     wt_of_tumor_tissue_removed_gms = models.TextField(max_length=50, blank=True, null=True)
#     vol_of_tissue_specimen_removed_cms_sx = models.TextField(max_length=50, blank=True, null=True)
#     vol_of_tumor_removed_cms_sx = models.TextField(max_length=50, blank=True, null=True)
#     whole_breast_reconstruction_type = models.CharField(max_length=50, choices=WHOLE_BREAST_CHOICES)
#     implant_type = models.CharField(max_length=50, choices=IMPLANT_TYPE_CHOICES, blank=True)
#     type_of_implant_others = models.CharField(max_length=100, blank=True)
#     implant_texture = models.CharField(max_length=50, choices=IMPLANT_TEXTURE_CHOICES, blank=True)
#     ibr_implant_brand = models.CharField(max_length=100, blank=True)
#     implant_material = models.CharField(max_length=50, choices=IMPLANT_MATERIAL_CHOICES, blank=True)
#     implant_material_others = models.CharField(max_length=100, blank=True)
#     ibr_volume_size_of_implant = models.TextField(null=True, blank=True)
#     implant_sling_details = models.CharField(max_length=50, choices=IMPLANT_SLING_CHOICES, blank=True)
#     patient_id = models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
#     mastectomy_id = models.PositiveBigIntegerField(unique=True,primary_key=True)
#     flap_types=models.CharField(max_length=50, choices=TYPE_OF_FLAP_CHOICES, null=True, blank=True)
#     flap_type_others=models.TextField(max_length=100,blank=True,null=True)
#     fbr_no_of_flaps=models.TextField(max_length=100,blank=True,null=True)
#     fbr_size_of_flap_cms=models.TextField(max_length=100,blank=True,null=True)
#     fbr_weight_of_flaps_gms=models.TextField(max_length=100,blank=True,null=True)
#     flap_vascularity=models.CharField(max_length=50, choices=FLAP_VASCULARITY_CHOICES, null=True, blank=True)
#     flap_vascularity_others=models.TextField(max_length=100,blank=True,null=True)
#     flap_assessment=models.CharField(max_length=50, choices=FLAP_ASSESSMENT_CHOICES, null=True, blank=True)
#     type_of_combination_flaps = models.CharField(max_length=200, choices=COMBINATION_FLAPS_CHOICES, blank=True, null=True)
#     perforator_flap = models.CharField(max_length=100, choices=PERFORATOR_FLAP_CHOICES, blank=True, null=True)
#     dual_perforator_flap_others = models.TextField(max_length=100, blank=True, null=True)
#     multiple_perforator_flap_others = models.TextField(max_length=100, blank=True, null=True)
#     type_of_combination = models.CharField(max_length=50, choices=COMBINATION_TYPE_CHOICES, blank=True, null=True)
#     no_of_flaps = models.TextField(max_length=50, blank=True, null=True)
#     size_of_flaps_cms = models.TextField(max_length=50, blank=True, null=True)
#     weight_of_flaps_gms = models.TextField(max_length=50, blank=True, null=True)
#     ifbr_flap_vascularity = models.CharField(max_length=50, choices=VASCULARITY_CHOICES, blank=True, null=True)
#     ifbr_flap_vascularity_others = models.TextField(max_length=100, blank=True, null=True)
#     ifbr_flap_assessment = models.CharField(max_length=50, choices=FLAP_ASSESSMENT_CHOICES, blank=True, null=True)
#     ifbr_implant_type = models.CharField(max_length=50, choices=IMPLANT_TYPE_CHOICES, blank=True, null=True)
#     ifbr_type_of_implant_others = models.TextField(max_length=100, blank=True, null=True)
#     ifbr_implant_texture = models.CharField(max_length=50, choices=IMPLANT_TEXTURE_CHOICES, blank=True, null=True)
#     implant_brand = models.TextField(max_length=100, blank=True, null=True)
#     ifbr_implant_material = models.CharField(max_length=50, choices=IMPLANT_MATERIAL_CHOICES, blank=True, null=True)
#     ifbr_implant_material_others = models.TextField(max_length=100, blank=True, null=True)
#     volume_size_of_implant = models.TextField(max_length=50, blank=True, null=True)
#     implant_sling_details = models.CharField(max_length=50, choices=IMPLANT_SLING_CHOICES, blank=True, null=True)
#     icg_done=models.CharField(max_length=100, choices=ICG_DONE_CHOICES, null=True, blank=True)
#     perfusion_percentage=models.TextField(max_length=100,blank=True,null=True)
#     incision_type=models.CharField(max_length=100, choices=INCISION_TYPE_CHOICES, null=True, blank=True)
#     enter_the_data_if_any_other_incision_is_given=models.TextField(max_length=100,blank=True,null=True)
#     symmetry_surgery=models.CharField(max_length=100, choices=SYMMETRY_SURGERY_CHOICES, null=True, blank=True)
#     contralateral_symmetrisation_surgery_others=models.TextField(max_length=100,blank=True,null=True)
#     wt_vol_of_tissue_specimen_removedgms_cc=models.TextField(max_length=100,blank=True,null=True)
#     technique=models.CharField(max_length=100, choices=TECHNIQUE_CHOICES, null=True, blank=True)
#     skin_incision=models.CharField(max_length=100, choices=SKIN_INCISION_CHOICES, null=True, blank=True)
#     skin_incision_others=models.TextField(max_length=100,blank=True,null=True)
#     pedicle_used=models.CharField(max_length=100, choices= PEDICLES_USED_CHOICES, null=True, blank=True)
#     nippleareola_complex=models.CharField(max_length=100, choices=NIPPLEAREOLA_CHOICES, null=True, blank=True)
#     drains_used=models.CharField(max_length=100, choices=DRAINS_USED_CHOICES, null=True, blank=True)
#     mastectomy_type=models.CharField(max_length=100, choices=MASTECTOMY_TYPE_CHOICES, null=True, blank=True)
#     breast_size=models.CharField(max_length=100, choices=BREAST_SIZE_CHOICES, null=True, blank=True)
#     pm_wt_of_tumor_tissue_removed_gms=models.TextField(max_length=100,blank=True,null=True)
#     pm_vol_of_tissue_specimen_removed_cms_sx=models.TextField(max_length=100,blank=True,null=True)
#     pm_other_details=models.TextField(max_length=100,blank=True,null=True)
#     nodes_palpable = models.CharField(max_length=25, choices=YES_NO_DNA_NA, blank=True)
#     sentinel_lymph_node_biopsy_guided_by = models.CharField(  max_length=30, choices=SLNB_GUIDED_BY, blank=True)
#     frozen_biopsy_sample = models.CharField(max_length=255, blank=True, null=True)
#     nodes_fnac_done = models.CharField(max_length=25, choices=YES_NO_DNA_NA, blank=True)
#     nodes_fnac_status = models.CharField(max_length=25, choices=FNAC_STATUS, blank=True)
#     nodes_excised = models.JSONField(blank=True, null=True)
#     nodes_excised_others = models.CharField(max_length=100, blank=True, null=True)
#     palpable_nodes_excised = models.IntegerField(blank=True, null=True)
#     palpable_nodes_positive = models.IntegerField(blank=True, null=True)
#     sentinel_nodes_excised = models.IntegerField(blank=True, null=True)
#     sentinel_nodes_positive = models.IntegerField(blank=True, null=True)
#     axillary_nodes_excised = models.IntegerField(blank=True, null=True)
#     axillary_nodes_positive = models.IntegerField(blank=True, null=True)
#     other_nodes_excised = models.IntegerField(blank=True, null=True)
#     other_nodes_positive = models.IntegerField(blank=True, null=True)
#     levels_of_lymph_nodes_excised = models.TextField(blank=True, null=True, choices= LYMPH_LEVELS)
#     method_of_labelling_sentinel_node = models.CharField(max_length=30, choices=SENTINEL_LABEL, blank=True)
#     sentinel_label_others = models.TextField(max_length=100, blank=True, null=True)
#     drain_insertion = models.CharField(max_length=25, choices=YES_NO_DNA_NA, blank=True)
#     specimen_mammography_done = models.CharField(max_length=25, choices=YES_NO_DNA_NA, blank=True)
#     cosmetic_score_lt_breast = models.CharField(max_length=25, choices=COSMETIC_SCORE, blank=True)
#     cosmetic_score_rt_breast = models.CharField(max_length=25, choices=COSMETIC_SCORE, blank=True)
#     hospital_stay_duration_days = models.TextField(blank=True, null=True)
#     complication = models.CharField(max_length=50, choices=YES_NO_DATA_CHOICES, blank=True, null=True)
#     date_complcation = models.DateField(blank=True, null=True)
#     type_of_complications = models.CharField(max_length=50, choices=COMPLICATION_TYPE_CHOICES, blank=True, null=True)
#     post_surgery_complication_grade = models.CharField(max_length=250, choices=COMPLICATION_GRADE_CHOICES, blank=True, null=True)
#     complication_category = models.CharField(max_length=50, choices=COMPLICATION_CATEGORY_CHOICES, blank=True, null=True)
#     treatment_type = models.CharField(max_length=50, choices=TREATMENT_TYPE_CHOICES, blank=True, null=True)
#     treatment_for_post_surgery_complication = models.TextField(max_length=50, blank=True, null=True)
#     re_excision_surgery = models.CharField(max_length=50, choices=RE_EXCISION_CHOICES, blank=True, null=True)
#     comments = models.TextField(max_length=50, blank=True, null=True)

class Followup(models.Model):
 
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    followup_id=models.IntegerField(null=True,blank=True)
    surgery_date = models.DateField(blank=True, null=True)
    lesion_location = models.TextField(null=True, blank=True)
    location_of_lesion_category = models.TextField(null=True, blank=True)
    contact_no = models.TextField(null=True, blank=True)
    email_id = models.TextField(null=True, blank=True)
    age = models.TextField(null=True, blank=True)
    gender = models.TextField(null=True, blank=True)
    hospital = models.TextField(null=True, blank=True)
    last_followup_date = models.DateField(blank=True, null=True)
    last_followup_status = models.TextField(null=True, blank=True)
    last_followup_comments = models.TextField(null=True, blank=True)
    scheduled_appointment_date = models.DateField(blank=True, null=True)
    date_of_visit = models.DateField(blank=True, null=True)
    followup_duration_in_months = models.TextField(null=True, blank=True)
    followup_duration_in_years = models.TextField(null=True, blank=True)
    followup_visit_type = models.TextField(null=True, blank=True)
    followup_visit_duration = models.TextField(null=True, blank=True)
    followup_visit_other_duration = models.TextField(null=True, blank=True)
    diagnosis = models.TextField(null=True, blank=True)
    reason_complaint = models.TextField(null=True, blank=True)
    clinical_examination_findings = models.TextField(null=True, blank=True)
    cosmetic_score_lt_breast = models.TextField(null=True, blank=True)
    cosmetic_score_rt_breast = models.TextField(null=True, blank=True)
    followup_test_type_advised = models.TextField(null=True, blank=True)
    type_of_radiology_investigation_advised = models.TextField(null=True, blank=True)
    radiology_investigation_date = models.DateField(blank=True, null=True)
    radiology_investigation_impression = models.TextField(null=True, blank=True)
    type_of_other_investigation_advised = models.TextField(null=True, blank=True)
    other_investigation_date = models.DateField(blank=True, null=True)
    other_investigation_impression = models.TextField(null=True, blank=True)
    clinician_s_advice = models.TextField(null=True, blank=True)
    recurrence_status = models.TextField(null=True, blank=True)
    locoregional_recurrence_yes_or_no = models.TextField(null=True, blank=True)
    locoregional_recurrence_date = models.DateField(blank=True, null=True)
    locoregional_recurrence_site = models.TextField(null=True, blank=True)
    type_of_test_for_recurrence = models.TextField(null=True, blank=True)
    test_recurrence_report = models.TextField(null=True, blank=True)
    test_recurrence_diagnosis = models.TextField(null=True, blank=True)
    recurrence_treatment_details = models.TextField(null=True, blank=True)
    distant_recurrence_yes_or_no = models.TextField(null=True, blank=True)
    date_of_distant_recurrence = models.DateField(blank=True, null=True)
    site_distant_recurrence = models.TextField(null=True, blank=True)
    benign_recurrence = models.TextField(null=True, blank=True)
    benign_recurrence_date = models.DateField(blank=True, null=True)
    follow_up_status = models.TextField(null=True, blank=True)
    current_status_survivor_or_deceased = models.TextField(null=True, blank=True)
    complications = models.TextField(null=True, blank=True)
    type_of_post_surgery_complication = models.TextField(null=True, blank=True)
    date_of_death = models.DateField(blank=True, null=True)
    next_followup_visit_date = models.DateField(blank=True, null=True)
    reminder_sms_whatsapp_jehangir_it = models.TextField(null=True, blank=True)
    reminder_phonecall = models.TextField(null=True, blank=True)
    reminder_phonecall_by = models.TextField(null=True, blank=True)
    next_followup_visit_status = models.TextField(null=True, blank=True)
    comments = models.TextField(null=True, blank=True)
    case_summ_fup_comments = models.TextField(null=True, blank=True)



class Nast(models.Model):
    patient_id=models.ForeignKey(PatientBasicInfo,on_delete=models.CASCADE)
    nast_id=models.AutoField(primary_key=True)
    surgery_date = models.DateField(blank=True, null=True)
    lesion_location = models.TextField(blank=True, null=True)
    hospital = models.TextField(blank=True, null=True)
    age = models.TextField(blank=True, null=True)
    gender = models.TextField(blank=True, null=True)
    diagnosis = models.TextField(blank=True, null=True)
    NAST_Yes_No = models.TextField(blank=True, null=True)
    Type_of_NAST = models.TextField(blank=True, null=True)
    NACT_Status = models.TextField(blank=True, null=True)
    NACT_Place = models.TextField(blank=True, null=True)
    NACT_Detail = models.TextField(blank=True, null=True)
    NACT_Plan = models.TextField(blank=True, null=True)
    NACT_NAHT_Start_Date = models.DateField(blank=True, null=True)
    NACT_Patient_Weight = models.TextField(blank=True, null=True)
    NACT_Drugs_Adminstered = models.TextField(blank=True, null=True)
    NACT_Number_Cycles = models.TextField(blank=True, null=True)
    NACT_Cycle_Weekly_Frequency = models.TextField(blank=True, null=True)
    NACT_Drug_Total_Dose = models.TextField(blank=True, null=True)
    NACT_Drug_Unit = models.TextField(blank=True, null=True)
    Toxicity_Type = models.TextField(blank=True, null=True)
    Toxicity_Grade = models.TextField(blank=True, null=True)
    Toxicity_Treatment = models.TextField(blank=True, null=True)
    Toxicity_Response = models.TextField(blank=True, null=True)
    Toxicity_At_Cycle = models.TextField(blank=True, null=True)
    NACT_Change_Due_To_Toxicity = models.TextField(blank=True, null=True)
    Post_NACT_PreOP_Imaging_Done = models.TextField(blank=True, null=True)
    post_nat_size = models.TextField(blank=True, null=True)
    post_nat_size_unit = models.TextField(blank=True, null=True)
    longest_dimesnion_post_nast = models.TextField(blank=True, null=True)
    post_nat_size_measured_by = models.TextField(blank=True, null=True)
    NACT_Imaging_Date = models.DateField(blank=True, null=True)
    NACT_Tumor_Response_Check_Method = models.TextField(blank=True, null=True)
    NACT_Clinical_Tumor_Response_NACT = models.TextField(blank=True, null=True)
    NACT_Clinical_Tumor_Size = models.TextField(blank=True, null=True)
    NACT_Clinical_Tumor_Size_Unit = models.TextField(blank=True, null=True)
    NACT_Clinical_Response_Impression = models.TextField(blank=True, null=True)
    NACT_Clinical_Response_Node = models.TextField(blank=True, null=True)
    NACT_Clinical_Date_Tumor_Size_Checked = models.DateField(blank=True, null=True)
    mid_nast_workup_y_n = models.TextField(blank=True, null=True)
    mid_nast_modality = models.TextField(blank=True, null=True)
    mid_nast_mammogram_date = models.DateField(blank=True, null=True)
    mid_nast_mammogram_focality = models.TextField(blank=True, null=True)
    mid_nast_mammogram_size = models.TextField(blank=True, null=True)
    mid_nast_mammogram_nodes = models.TextField(blank=True, null=True)
    mid_nast_mammogram_contralateral_side_findings = models.TextField(blank=True, null=True)
    mid_nast_mammogram_clipping = models.TextField(blank=True, null=True)
    mid_nast_mammogram_quadrant_location = models.TextField(blank=True, null=True)
    mid_nast_mammogram_clock_position = models.TextField(blank=True, null=True)
    mid_nast_cesm_date = models.DateField(blank=True, null=True)
    mid_nast_cesm_focality = models.TextField(blank=True, null=True)
    mid_nast_cesm_size = models.TextField(blank=True, null=True)
    mid_nast_cesm_nodes = models.TextField(blank=True, null=True)
    mid_nast_cesm_contralateral_side_findings = models.TextField(blank=True, null=True)
    mid_nast_cesm_clipping = models.TextField(blank=True, null=True)
    mid_nast_cesm_quadrant_location = models.TextField(blank=True, null=True)
    mid_nast_cesm_clock_position = models.TextField(blank=True, null=True)
    mid_nast_usg_date = models.DateField(blank=True, null=True)
    mid_nast_usg_focality = models.TextField(blank=True, null=True)
    mid_nast_usg_size = models.TextField(blank=True, null=True)
    mid_nast_usg_nodes = models.TextField(blank=True, null=True)
    mid_nast_usg_contralateral_side_findings = models.TextField(blank=True, null=True)
    mid_nast_usg_clipping = models.TextField(blank=True, null=True)
    mid_nast_usg_quadrant_location = models.TextField(blank=True, null=True)
    mid_nast_usg_clock_position = models.TextField(blank=True, null=True)
    mid_nast_extent_of_irregularity = models.TextField(blank=True, null=True)
    mid_nast_dcis = models.TextField(blank=True, null=True)
    mid_nast_dcis_extent = models.TextField(blank=True, null=True)
    mid_nast_workup_comments = models.TextField(blank=True, null=True)
    NACT_Clinical_Completion_Status = models.TextField(blank=True, null=True)
    NACT_NAHT_Clinical_End_Date = models.DateField(blank=True, null=True)
    post_nast_workup_y_n = models.TextField(blank=True, null=True)
    post_nast_modality = models.TextField(blank=True, null=True)
    post_nast_mammogram_date = models.DateField(blank=True, null=True)
    post_nast_mammogram_focality = models.TextField(blank=True, null=True)
    post_nast_mammogram_size = models.TextField(blank=True, null=True)
    post_nast_mammogram_nodes = models.TextField(blank=True, null=True)
    post_nast_mammogram_contralateral_side_findings = models.TextField(blank=True, null=True)
    post_nast_mammogram_clipping = models.TextField(blank=True, null=True)
    post_nast_mammogram_quadrant_location = models.TextField(blank=True, null=True)
    post_nast_mammogram_clock_position = models.TextField(blank=True, null=True)
    post_nast_cesm_date = models.DateField(blank=True, null=True)
    post_nast_cesm_focality = models.TextField(blank=True, null=True)
    post_nast_cesm_size = models.TextField(blank=True, null=True)
    post_nast_cesm_nodes = models.TextField(blank=True, null=True)
    post_nast_cesm_contralateral_side_findings = models.TextField(blank=True, null=True)
    post_nast_cesm_clipping = models.TextField(blank=True, null=True)
    post_nast_cesm_quadrant_location = models.TextField(blank=True, null=True)
    post_nast_cesm_clock_position = models.TextField(blank=True, null=True)
    post_nast_usg_date = models.DateField(blank=True, null=True)
    post_nast_usg_focality = models.TextField(blank=True, null=True)
    post_nast_usg_size = models.TextField(blank=True, null=True)
    post_nast_usg_nodes = models.TextField(blank=True, null=True)
    post_nast_usg_contralateral_side_findings = models.TextField(blank=True, null=True)
    post_nast_usg_clipping = models.TextField(blank=True, null=True)
    post_nast_usg_quadrant_location = models.TextField(blank=True, null=True)
    post_nast_usg_clock_position = models.TextField(blank=True, null=True)
    post_nast_extent_of_irregularity = models.TextField(blank=True, null=True)
    post_nast_dcis = models.TextField(blank=True, null=True)
    post_nast_dcis_extent = models.TextField(blank=True, null=True)
    post_nast_workup_comments = models.TextField(blank=True, null=True)
    NACT_Trastuzumab_Status = models.TextField(blank=True, null=True)
    NACT_Trastuzumab_Regime = models.TextField(blank=True, null=True)
    NACT_Trastuzumab_Courses_Taken = models.TextField(blank=True, null=True)
    NAHT_Status = models.TextField(blank=True, null=True)
    NAHT_Type = models.TextField(blank=True, null=True)
    NAHT_Duration = models.TextField(blank=True, null=True)
    NAHT_Side_Effects = models.TextField(blank=True, null=True)
    Clip_Number = models.TextField(blank=True, null=True)
    Clip_Date = models.DateField(blank=True, null=True)
    Clip_Insertion_After_Cycle = models.TextField(blank=True, null=True)
    Ovarian_Oophorectomy = models.TextField(blank=True, null=True)
    Ovarian_Ablation = models.TextField(blank=True, null=True)
    Comments = models.TextField(blank=True, null=True)
    Updated_By = models.TextField(blank=True, null=True)
    Last_Updated_By = models.TextField(blank=True, null=True)
    effect_nat_clean_calculated_field = models.TextField(blank=True, null=True)
    case_summ_nast_comments = models.TextField(blank=True, null=True)

















































































