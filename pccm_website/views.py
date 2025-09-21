import json
from django.shortcuts import render
from django.contrib.auth import authenticate, login, logout
from django.db import IntegrityError
from django.http import HttpResponseRedirect
from django.shortcuts import redirect, render
from django.urls import reverse
from django.contrib.auth.decorators import login_required
from django.views.decorators.cache import never_cache
from django.shortcuts import render, redirect
from django.contrib.auth import logout
from django.core.paginator import Paginator
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.shortcuts import get_object_or_404
from django.urls import reverse
from urllib.parse import urlencode
from .models import PatientBasicInfo, Visit, patientinformationhistory,clinical_examination,genetics
from django.db import transaction

from .forms import PatientBasicInfoForm, FlightPlanForm

from .models import *

# Create your views here.
def login_view(request):
    if request.user.is_authenticated:
        return redirect('index')
        
    if request.method == "POST":
        username = request.POST["username"]
        password = request.POST["password"]
        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request, user)
            return redirect('index')
        else:
            response = render(request, "pccm_website/login.html", {
                "message": "Invalid username and/or password."
            })
    else:
        response = render(request, "pccm_website/login.html")

    # Set no-cache headers
    response['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response['Pragma'] = 'no-cache'
    response['Expires'] = '0'

    return response   
def register(request):
    if request.method == "POST":
        username = request.POST["username"]
        email = request.POST["email"]

        # Ensure password matches confirmation
        password = request.POST["password"]
        confirmation = request.POST["confirmation"]
        if password != confirmation:
            return render(request, "auctions/register.html", {
                "message": "Passwords must match."
            })
        # Attempt to create new user
        try:
            user = User.objects.create_user(username, email, password)
            user.save()
        except IntegrityError:
            return render(request, "pccm_website.html", {
                "message": "Username already taken."
            })
        login(request, user)
        return HttpResponseRedirect(reverse("index"))
    else:
        return render(request, "pccm_website/register.html")

def logout_view(request):
    logout(request)
    response = redirect('login')
    response['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response['Pragma'] = 'no-cache'
    response['Expires'] = '0'
    return response

@never_cache
@login_required(login_url="login")

def index(request):
    object_list = PatientBasicInfo.objects.all().order_by('patient_id') 

    patient_count = object_list.count()

    paginator = Paginator(object_list, 15)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    current_patient_ids = page_obj.object_list.values_list('patient_id', flat=True)

    latest_visits = []
    for pid in current_patient_ids:
        latest = Visit.objects.filter(patient_id=pid).order_by('-visit_date').first()
        latest_visits.append(latest)

    combined = zip(page_obj, latest_visits)

    return render(request, 'pccm_website/index.html', {
        'combined': combined,
        'patient_count': patient_count,
        'page_obj': page_obj 
    })

def pccm_details_view(request):
    if request.method=="GET":
        return render(request,"pccm_website/pccm_details.html",{
            "form":PatientBasicInfoForm()
        })
    if request.method == 'POST':
        
        form = PatientBasicInfoForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('index')  # or change this to a "success" page if needed
        else:
            # form has errors
            return render(request, 'pccm_website/pccm_details.html', {'form': form})
    else:
        form = PatientBasicInfoForm()
        return render(request, 'pccm_website/pccm_details.html', {'form': form})


def visit_details(request,patient_id):
    if request.method=="GET":
        visit_info=Visit.objects.filter(patient_id=patient_id)
        return JsonResponse([ visit.serialize() for visit in  visit_info], safe=False)


def search_patients(request):
    if request.method == "POST":
        searched = request.POST['searched']
        patient_info = PatientBasicInfo.objects.filter(patient_id=searched)
        return render(request, 'pccm_website/search_result.html', {
            'searched': searched,
            'PatientBasicInfo': patient_info
        })
    else:
        return render(request, 'pccm_website/search_result.html', {
            'searched': '',
            'PatientBasicInfo': []
        })
@csrf_exempt
def add_visit(request, patient_id):
    try:
        if request.method == 'POST':
            data = json.loads(request.body)
            Visit.objects.create(
                patient_id= get_object_or_404(PatientBasicInfo, patient_id=patient_id),
                visit_date=data['visitDate'],
                investigation_intervention_advised1=data['investigation'],
                visit_type=data['visitType'],
                notes=data['notes'],
                next_visit_date=data['nextVisitDate']
            )
            return JsonResponse({'message': 'Visit added successfully'}, status=201)
        else:
            return JsonResponse({'error': 'Invalid method'}, status=405)
    except Exception as e:
        # Log the error message for debugging
        print(f"Error: {str(e)}")
        return JsonResponse({'error': 'Internal Server Error'}, status=500)


def total_visits(request):
    visits = Visit.objects.select_related('patient_id').all()
    return render(request, 'pccm_website/total_visits.html', {'visits': visits})


def p_id_search(request,patient_id):
        patient_info = PatientBasicInfo.objects.filter(patient_id=patient_id)
        return render(request, 'pccm_website/search_result.html', {
            'searched': patient_id,
            'PatientBasicInfo': patient_info
        })

def file_search(request,file_id):
        patient_info = PatientBasicInfo.objects.filter(file_number=file_id)
        return render(request, 'pccm_website/search_result.html', {
            'searched': file_id,
            'PatientBasicInfo': patient_info
        })

def patient_info(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        pih = patientinformationhistory.objects.filter(patient_id=patient).order_by('-id').first()
        data = {
            "patient_id": patient.patient_id,
            "jehangir_id": patient.jehangir_id,
            "file_number": patient.file_number,
            "referred_by": patient.referral_source,
            "name": patient.full_name,
            "age": patient.age_years,
            "gender": patient.gender,
            "dob": patient.date_of_birth,
            "identity_card": patient.id_proof,
            "id_number": patient.id_number,
            "address": patient.permanent_address,
            "phone": patient.mobile_number,
            "date":patient.date_of_registration,
            "alternate_number": patient.emergency_mobile_number,
            "occupation": patient.occupation,
            "email": patient.email,
            "height": pih.height if pih else "",
            "weight": pih.weight if pih else "",
            "bmi":pih.bmi if pih else "",
            "income":pih.annual_household_income if pih else "",
            "supplement":pih.supplement_taken if pih else "",
            "supplementType":pih.supplement_type if pih else "",
            "quantity":pih.supplement_quantity if pih else "",
            "usage":pih.supplement_duration if pih else "",
            "physical_activity_y_n":pih.physical_activity_y_n  if pih else "",
            "type_physical_activity":pih.type_physical_activity if pih else "",
            "frequency_physical_activity":pih.frequency_physical_activity if pih else "",
            "diet":pih.diet if pih else "",
            "alcohol_y_n":pih.alcohol_y_n if pih else "",
            "alcohol_consumption_age_yrs":pih.alcohol_consumption_age_yrs if pih else "",
            "quantity_alcohol_per_week":pih.quantity_alcohol_per_week if pih else "",
            "duration_alcohol_consumption":pih.duration_alcohol_consumption if pih else "",
            "comments_alcohol":pih.comments_alcohol if pih else "",
            "tobacco_y_n":pih.tobacco_y_n if pih else "",
            "tobacco_exposure_modes":pih.tobacco_exposure_modes if pih else "",
            "tobacco_types":pih.tobacco_types if pih else "",
            "tobacco_consumption_age_yrs":pih.tobacco_consumption_age_yrs if pih else "",
            "tobacco_frequency":pih.tobacco_frequency if pih else "",
            "quantity_tobacco_per_week":pih.quantity_tobacco_per_week if pih else "",
            "duration_tobacco_consumption":pih.duration_tobacco_consumption if pih else "",
            "comments_tobacco":pih.comments_tobacco if pih else "",
            "other_deleterious_habits":pih.other_deleterious_habits if pih else "",
            "marital_status":pih.marital_status if pih else "",
            "children":pih.has_children if pih else "",
            "daughters":pih.daughters if pih else "",
            "sons":pih.sons if pih else "",
            "age_at_menarche":pih.age_at_menarche_yrs if pih else "",
            "period_type":pih.period_type if pih else "",
            "last_menstrual_period":pih.date_last_menstrual_period if pih else "",
            "menopause_status":pih.menopause_status if pih else "",
            "age_at_menopause":pih.age_at_menopause_yrs if pih else "",
            "conceptions":pih.number_conceptions if pih else "",
            "pregnancies":pih.number_pregnancies if pih else "",
            "abortions":pih.number_abortions if pih else "",
            "treatment_first":pih.treatment_other_medical_history_1 if pih else "",
            "medical_first":pih.type_other_medical_history_1 if pih else "",
            "year_first":pih.diagnosis_year_other_medical_history_1 if pih else "",
            "treatment_second":pih.treatment_other_medical_history_2 if pih else "",
            "medical_second":pih.type_other_medical_history_2 if pih else "",
            "year_second":pih.diagnosis_year_other_medical_history_2 if pih else "",
            "treatment_third":pih.treatment_other_medical_history_3 if pih else "",
            "medical_third":pih.type_other_medical_history_3 if pih else "",
            "year_third":pih.diagnosis_year_other_medical_history_3 if pih else "",
            "treatment_fourth":pih.treatment_other_medical_history_4 if pih else "",
            "medical_fourth":pih.type_other_medical_history_4 if pih else "",
            "year_fourth":pih.diagnosis_year_other_medical_history_4 if pih else "",
            "data_detection":pih.complaint_detection_date if pih else "",
            "complaints_detected":pih.detected_by if pih else "",
            "age_diagnosis":pih.diagnosis_age_yrs if pih else "",
            "duration":pih.duration_of_current_complaints if pih else "",
            "metastasis":pih.metastasis_symptoms if pih else "",
            "bone_pain":pih.bone_pain if pih else "",
            "cough":pih.cough if pih else "",
            "jaundice":pih.jaundice if pih else "",
            "headache":pih.headache if pih else "",
            "weight_loss":pih.weight_loss if pih else "",
            "type_previous_cancer":pih.type_previous_cancer if pih else "",
            "year_diagnosed_previous_cancer":pih.year_diagnosed_previous_cancer if pih else "",
            "sisters":pih.sisters if pih else "",
            "brothers":pih.brothers if pih else "",
            "siblings":pih.siblings if pih else "",
            "cancer_first":pih.fch1_type_of_cancer if pih else "",
            "relation_first":pih.fch1_type_of_relation if pih else "",
            "degree_first":pih.fch1_degree_of_relation if pih else "",
            "age_first":pih.fch1_age_at_diagnosis if pih else "",
            "cancer_second":pih.fch2_type_of_cancer if pih else "",
            "relation_second":pih.fch2_type_of_relation if pih else "",
            "degree_second":pih.fch2_degree_of_relation if pih else "",
            "age_second":pih.fch2_age_at_diagnosis if pih else "",
            "usg_abdomen":pih.usg_abdomen if pih else "",
            "diag_usg":pih.diagnosis_usg_abdomen if pih else "",
            "detail_diag_usg":pih.details_diagnosis_usg_abdomen if pih else "",
            "cect":pih.cect_abd_thorax if pih else "",
            "visceral_cect":pih.visceral_metastasis_cect_abd_thorax if pih else "",
            "cect_thorax":pih.details_visceral_metastasis_cect_abd_thorax if pih else "",
            "pet":pih.pet_scan if pih else "",
            "visceral_pet":pih.visceral_metastasis_pet_scan if pih else "",
            "detail_pet_scan":pih.detail_visceral_metastasis_pet_scan if pih else "",
            "skeletal_pet":pih.skeletal_metastasis_pet_scan if pih else "",
            "detail_skeletal_scan":pih.detail_skeletal_metastasis_pet_scan if pih else "",
            "bone_scan":pih.bone_scan if pih else "",
            "skelatal_metasis_bone":pih.skeletal_metastasis_bone_scan if pih else "",
            "Detail_Skeletal_Metastasis_Bone":pih.detail_skeletal_metastasis_bone_scan if pih else "",
            "pih_notes":pih.notes if pih else "",
            "treatment":pih.treatment1_type_previous_cancer if pih else "",
            "details_1":pih.treatment_details if pih else "",
            "duration_1":pih.treatment_duration if pih else "",
            "treatment2":pih.treatment2_type_previous_cancer if pih else "",
            "duration_2":pih.treatment2_duration_previous_cancer if pih else "",
            "details_2":pih.details_of_treatment2_taken if pih else "",
            "treatment3":pih.treatment3_type_previous_cancer if pih else "",
            "duration_3":pih.treatment3_duration_previous_cancer if pih else "",
            "details_3":pih.details_of_treatment3_taken if pih else "",
            "treatment4":pih.treatment4_type_previous_cancer if pih else "",
            "duration_4":pih.treatment4_duration_previous_cancer if pih else "",
            "details_4":pih.details_of_treatment4_taken if pih else "",
            "clinical_sign1":pih.symptom_1 if pih else "",
            "clinical_sign2":pih.symptom_2 if pih else "",
            "clinical_sign3":pih.symptom_3 if pih else "",
            "clinical_sign4":pih.symptom_4 if pih else "",
            "retraction_right":pih.rb_symptom4_duration if pih else "",
            "discharge_right":pih.rb_symptom3_duration if pih else "",
            "lump_right":pih.rb_symptom2_duration if pih else "",
            "pain_right":pih.rb_symptom1_duration if pih else "",
            "retraction_left":pih.lb_symptom4_duration if pih else "",
            "discharge_left":pih.lb_symptom3_duration if pih else "",
            "lump_left":pih.lb_symptom2_duration if pih else "",
            "pain_left":pih.lb_symptom1_duration if pih else "",
        }
        return JsonResponse(data)


    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            patientinformationhistory.objects.create(
                patient_id=patient,
                height=data.get('height'),
                weight=data.get('weight'),
                bmi=data.get('bmi'),
                annual_household_income=data.get('income'),
                supplement_taken=data.get('supplement') in ['true', 'True', True],
                supplement_type=data.get('supplementType'),
                supplement_quantity=data.get('quantity'),
                supplement_duration=data.get('usage'),
                physical_activity_y_n=data.get('physical_activity_y_n'),
                type_physical_activity=data.get('type_physical_activity'),
                frequency_physical_activity=data.get('frequency_physical_activity'),
                diet=','.join(data.get('diet', [])),
                alcohol_y_n=data.get('alcohol_y_n'),
                alcohol_consumption_age_yrs=data.get('alcohol_consumption_age_yrs'),
                quantity_alcohol_per_week=data.get('quantity_alcohol_per_week'),
                duration_alcohol_consumption=data.get('duration_alcohol_consumption'),
                comments_alcohol=data.get('comments_alcohol'),
                tobacco_y_n=data.get('tobacco_y_n'),
                tobacco_exposure_modes=','.join(data.get('tobacco_exposure_modes', [])),
                tobacco_types=','.join(data.get('tobacco_types', [])),
                tobacco_consumption_age_yrs=data.get('tobacco_consumption_age_yrs'),
                tobacco_frequency=data.get('tobacco_frequency'),
                quantity_tobacco_per_week=data.get('quantity_tobacco_per_week'),
                duration_tobacco_consumption=data.get('duration_tobacco_consumption'),
                comments_tobacco=data.get('comments_tobacco'),
                other_deleterious_habits=data.get('other_deleterious_habits'),
                marital_status=data.get('marital_status'),
                has_children=data.get('children') in ['yes', 'Yes', True],
                daughters=data.get('daughters'),
                sons=data.get('sons'),
                age_at_menarche_yrs=data.get('age_at_menarche'),
                period_type=data.get('period_type'),
                date_last_menstrual_period=data.get('last_menstrual_period'),
                menopause_status=data.get('menopause_status'),
                age_at_menopause_yrs=data.get('age_at_menopause'),
                complications_associated_with_menopause=data.get('menopause_complications'),
                number_conceptions=data.get('conceptions'),
                number_pregnancies=data.get('pregnancy'),
                number_abortions=data.get('abortions'),
                any_complications_during_pregnancy=data.get('pregnancy_complications'),
                age_first_pregnancy=data.get('age_first_pregnancy'),
                breast_feeding=data.get('breastfeeding') in ['yes', 'Yes', True],
                fertility_treatment_y_n=data.get('fertility') in ['yes', 'Yes', True],
                type_fertility_treatment=data.get('fertility_type'),
                details_fertility_treatment=data.get('fertility_details'),
                cycles_fertility_treatment=data.get('fertility_cycles'),
                success_fertility_treatment=data.get('fertility_success') in ['yes', 'Yes', True],
                type_birth_control_used=data.get('birth_control_type'),
                duration_birth_control=data.get('birth_control_duration'),
                details_birth_control=data.get('birth_control_details'),
                type_other_medical_history_1=data.get('medical_first'),
                diagnosis_year_other_medical_history_1=data.get('year_first'),
                treatment_other_medical_history_1=data.get('treatment_first'),
                type_other_medical_history_2=data.get('medical_second'),
                diagnosis_year_other_medical_history_2=data.get('year_second'),
                treatment_other_medical_history_2=data.get('treatment_second'),
                type_other_medical_history_3=data.get('medical_third'),
                diagnosis_year_other_medical_history_3=data.get('year_third'),
                treatment_other_medical_history_3=data.get('treatment_third'),
                type_other_medical_history_4=data.get('medical_fourth'),
                diagnosis_year_other_medical_history_4=data.get('year_fourth'),
                treatment_other_medical_history_4=data.get('treatment_fourth'),
                detected_by=data.get('complaints_detected'),
                complaint_detection_date=data.get('data_detection'),
                diagnosis_age_yrs = data.get('age_diagnosis'),
                duration_of_current_complaints = data.get('duration'),
                metastasis_symptoms=data.get('metastasis'),
                bone_pain=data.get('bone_pain'),
                cough=data.get('cough'),
                jaundice=data.get('jaundice'),
                headache=data.get('headache'),
                weight_loss=data.get('weight_loss'),
                type_previous_cancer=data.get('type_previous_cancer'),
                year_diagnosed_previous_cancer=data.get('year_diagnosed_previous_cancer'),
                siblings=data.get('siblings'),
                sisters=data.get('sisters'),
                brothers=data.get('brothers'),
                fch1_type_of_cancer=data.get('cancer_first'),
                fch1_degree_of_relation=data.get('degree_first'),
                fch1_type_of_relation=data.get('relation_first'),
                fch1_age_at_diagnosis=data.get('age_first'),
                fch2_type_of_cancer=data.get('cancer_second'),
                fch2_degree_of_relation=data.get('degree_second'),
                fch2_type_of_relation=data.get('relation_second'),
                fch2_age_at_diagnosis=data.get('age_second'),
                usg_abdomen=data.get('usg_abdomen'),
                diagnosis_usg_abdomen=data.get('diag_usg'),
                details_diagnosis_usg_abdomen=data.get('detail_diag_usg'),
                cect_abd_thorax=data.get('cect'),
                visceral_metastasis_cect_abd_thorax=data.get('visceral_cect'),
                details_visceral_metastasis_cect_abd_thorax=data.get("cect_thorax"),
                pet_scan=data.get("pet"),
                visceral_metastasis_pet_scan=data.get("visceral_pet"),
                detail_visceral_metastasis_pet_scan=data.get("detail_pet_scan"),
                skeletal_metastasis_pet_scan=data.get("skeletal_pet"),
                detail_skeletal_metastasis_pet_scan=data.get("detail_skeletal_scan"),
                bone_scan=data.get("bone_scan"),
                skeletal_metastasis_bone_scan=data.get("skelatal_metasis_bone"),
                detail_skeletal_metastasis_bone_scan=data.get("Detail_Skeletal_Metastasis_Bone"),
                notes=data.get("pih_notes"),
                treatment1_type_previous_cancer=data.get("treatment"),
                treatment_details=data.get("details_1"),
                treatment_duration=data.get("duration_1"),
                treatment2_type_previous_cancer=data.get("treatment2"),
                details_of_treatment2_taken=data.get("details_2"),
                treatment2_duration_previous_cancer=data.get("duration_2"),
                treatment3_type_previous_cancer=data.get("treatment3"),
                details_of_treatment3_taken=data.get("details_3"),
                treatment3_duration_previous_cancer=data.get("duration_3"),
                treatment4_type_previous_cancer=data.get("treatment4"),
                details_of_treatment4_taken=data.get("details_4"),
                treatment4_duration_previous_cancer=data.get("duration_4"),
                symptom_1=data.get("clinical_sign1"),
                symptom_2=data.get("clinical_sign2"),
                symptom_3=data.get("clinical_sign3"),
                symptom_4=data.get("clinical_sign4"),
                rb_symptom1_duration=data.get("pain_right"),
                rb_symptom2_duration=data.get("lump_right"),
                rb_symptom3_duration=data.get("discharge_right"),
                rb_symptom4_duration=data.get("retraction_right"),
                lb_symptom1_duration=data.get("pain_left"),
                lb_symptom2_duration=data.get("lump_left"),
                lb_symptom3_duration=data.get("discharge_left"),
                lb_symptom4_duration=data.get("retraction_left"),
            )
            return JsonResponse({'message': 'Patient details added successfully'}, status=201)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)
    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def clinical_exam(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        # try:
            clinical_exam = clinical_examination.objects.filter(patient_id=patient).order_by("-pk")[0]
            data = {
                "arm_edema": clinical_exam.arm_edema,
                "breast_size": clinical_exam.breast_size,
                "ptosis": clinical_exam.ptosis,
                "bra_size": clinical_exam.bra_size,
                "bra_cup_size": clinical_exam. bra_size_cup,
                "lump_in_breast": clinical_exam.lump_in_breast,
                "mastitis_type": clinical_exam.mastitis_type,
                "tenderness": clinical_exam.tenderness,
                "nipple_retraction": clinical_exam.nipple_retraction,
                "discharge": clinical_exam.nipple_discharge,
                "discharge_type": clinical_exam.nipple_discharge_type,
                "skin_change": clinical_exam.skin_change,
                "skin_change_type": clinical_exam.skin_change_type.split(',') if clinical_exam.skin_change_type else [],
                "location_right": clinical_exam.location_right.split(',') if clinical_exam.location_right else [],
                "location_left": clinical_exam.location_left.split(',') if clinical_exam.location_left else [],
                "location_of_lesion": clinical_exam.lesion_category,
                "size": clinical_exam.lump_size,
                "consistency": clinical_exam.lump_consistency,
                "sternal_notch_to_nipple": clinical_exam.sternal_notch_to_nipple_distance_cm,
                "tumor_distance_from_nipple": clinical_exam.tumor_distance_from_nipple,
                "distance_from_im_crease": clinical_exam.distance_from_im_crease_lower_quadrant_tumor,
                "skin_tethering": clinical_exam.skin_tethering,
                "local_edema": clinical_exam.local_edema,
                "tumor_breast_ratio": clinical_exam.tumor_breast_ratio,
                "axillary_location":clinical_exam.palpable_axillary_nodes_location,
                "axillary_fixity":clinical_exam.palpable_axillary_nodes_fixity,
                "supraclav_location":clinical_exam.palpable_supraclavicular_nodes_location,
                "supraclav_fixity":clinical_exam.palpable_supraclavicular_nodes_fixity,
                "supraclavicular_nodes_number":clinical_exam.palpable_supraclavicular_nodes_number,
                "supraclavicular_nodes_size":clinical_exam.palpable_supraclavicular_nodes_size,
                "auxillary_node_size":clinical_exam.palpable_axillary_nodes_size,
                "auxillary_node_number":clinical_exam.palpable_axillary_nodes_number,
                "arm_circumferance":clinical_exam.arm_circumfernce_cm,
                "arm_volume":clinical_exam.arm_volume_cc,
                "arm_elbow":clinical_exam.arm_to_elbow_cm,
                "contralateral":clinical_exam.contralateral_breast,
                "consent":clinical_exam.consent,
                "diag_notes":clinical_exam.diagnosis_and_advice_notes,
                "status_disease":clinical_exam.status_of_the_disease,
                "clinical_ecog":clinical_exam.ecog,
                "clinical_notes":clinical_exam.on_examination_notes,
                "Provisional_Diagnosis":clinical_exam.provisional_diagnosis,
                "comments":clinical_exam.comments,
                "clinical_followup":clinical_exam.follow_up_advised
            }
            return JsonResponse(data)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            clinical_examination.objects.update_or_create(
                patient_id=patient,
                arm_edema=data.get('arm_edema'),
                breast_size=data.get('breast_size'),
                ptosis=data.get('ptosis'),
                bra_size=data.get('bra_size_number'),
                bra_size_cup=data.get('bra_size_cup'),
                lump_in_breast=data.get('lump_in_breast'),
                mastitis_type=data.get('mastitis'),
                tenderness=data.get('tenderness'),
                nipple_retraction=data.get('nipple_retraction'),
                nipple_discharge=data.get('discharge'),
                nipple_discharge_type=data.get('discharge_type'),
                skin_change=data.get('skin_change'),
                skin_change_type=','.join(data.get('skin_change_type', [])),  # List to comma-separated string
                location_right=','.join(data.get('location_right', [])),
                location_left=','.join(data.get('location_left', [])),
                lesion_category=data.get('location_of_lesion_category'),
                lump_size=data.get('lump_size'),
                lump_consistency=data.get('lump_consistency'),
                sternal_notch_to_nipple_distance_cm=data.get('sternal_notch_to_nipple_distance_cm'),
                tumor_distance_from_nipple=data.get('tumor_distance_from_nipple'),
                distance_from_im_crease_lower_quadrant_tumor=data.get('distance_from_im_crease_lower_quadrant_tumor'),
                skin_tethering=data.get('skin_tethering'),
                local_edema=data.get('local_edema'),
                tumor_breast_ratio=data.get('tumor_breast_ratio'),
                palpable_axillary_nodes_location=data.get('axillary_location'),
                palpable_axillary_nodes_fixity=data.get('axillary_fixity'),
                palpable_axillary_nodes_size=data.get('axillary_size'),
                palpable_axillary_nodes_number=data.get('axillary_number'),
                palpable_supraclavicular_nodes_location=data.get('supraclavicular_location'),
                palpable_supraclavicular_nodes_fixity=data.get('supraclavicular_fixity'),
                palpable_supraclavicular_nodes_size=data.get('supraclavicular_size'),
                palpable_supraclavicular_nodes_number=data.get('supraclavicular_number'),
                diagnosis_and_advice_notes=data.get('diagnosis_and_advice_notes'),
                arm_circumfernce_cm=data.get('arm_circumfernce_cm'),
                arm_volume_cc=data.get('arm_volume_cc'),
                arm_to_elbow_cm=data.get('arm_to_elbow_cm'),
                consent=data.get('consent'),
                contralateral_breast=data.get('contralateral_breast'),
                status_of_the_disease=data.get('status_of_the_disease'),
                ecog=data.get('ecog'),
                on_examination_notes=data.get('on_examination_notes'),
                provisional_diagnosis=data.get('provisional_diagnosis'),
                follow_up_advised=data.get('follow_up_advised'),
                comments=data.get('comments'),
            )
            

            return JsonResponse({'message': 'Clinical exam data saved successfully.'}, status=201)

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def case_summary(request,patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method=='GET':
        
        case_summary=casesummary.objects.filter(patient_id=patient).order_by("-pk")[0]
        data={
            "lesion_location":case_summary.lesion_location if case_summary else "",
            "biopsy_diagnosis":case_summary.biopsy_diagnosis if case_summary else "",
            "chief_complaint_symptoms":case_summary.chief_complaint_symptoms if case_summary else "",
            "past_outside_diagnostic_workup_y_n":case_summary.past_outside_diagnostic_workup_y_n if case_summary else "",
            "podw_mammogram":case_summary.podw_mammogram if case_summary else "",
            "podw_usg":case_summary.podw_usg if case_summary else "",
            "podw_petct":case_summary.podw_petct if case_summary else "",
            "podw_ctscan":case_summary.podw_ctscan if case_summary else "",
            "podw_mri":case_summary.podw_mri if case_summary else "",
            "podw_fnac":case_summary.podw_fnac if case_summary else "",
            "podw_biopsy":case_summary.podw_biopsy if case_summary else "",
            "podw_receptor_status":case_summary.podw_receptor_status if case_summary else "",
            "podw_other":case_summary.podw_other if case_summary else "",
            "podw_comments":case_summary.podw_comments if case_summary else "",
            "radiology_workup_mammogram":case_summary.radiology_workup_mammogram if case_summary else "",
            "radiology_workup_usg":case_summary.radiology_workup_usg if case_summary else "",
            "radiology_workup_petct":case_summary.radiology_workup_petct if case_summary else "",
            "radiology_workup_mri":case_summary.radiology_workup_mri if case_summary else "",
            "radiology_workup_ctscan":case_summary.radiology_workup_ctscan if case_summary else "",
            "radiology_workup_cesm":case_summary.radiology_workup_cesm if case_summary else "",
            "radiology_workup_other":case_summary.radiology_workup_other if case_summary else "",
            "radiology_workup_comments":case_summary.radiology_workup_comments if case_summary else "",
            "cT": case_summary.clinical_staging_radiology_cT if case_summary else "",
            "cN": case_summary.clinical_staging_radiology_cN if case_summary else "",
            "fnac_date": case_summary.fnac_breast_date if case_summary  else "",
            "fnac_impression": case_summary.fnac_impression if case_summary else "",
            "biopsy_date": case_summary.date_of_biopsy if case_summary  else "",
            "biopsy_impression": case_summary.biopsy_impression if case_summary else "",
            "er_status": case_summary.tumor_biopsy_er_status if case_summary else "",
            "er_percent": case_summary.tumor_biopsy_er_percent if case_summary else "",
            "pr_status": case_summary.tumor_biopsy_pr_status if case_summary else "",
            "pr_percent": case_summary.tumor_biopsy_pr_percent if case_summary else "",
            "her2_status": case_summary.tumor_biopsy_her2_status if case_summary else "",
            "her2_percent": case_summary.tumor_biopsy_her2_grade if case_summary else "",
            "fish_status": case_summary.tumor_biopsy_fish_status if case_summary else "",
            "fish_percent": case_summary.her2_fish_cep17_erbb2_ratio if case_summary else "",
            "ki67_percent": case_summary.tumor_biopsy_ki67_percent if case_summary else "",
            "receptor_comments": case_summary.biopsy_histopath_comments if case_summary else "",
            "nact_start": case_summary.nact_start_date if case_summary else "",
            "nact_end": case_summary.nact_end_date if case_summary else "",
            "nact_regimen": case_summary.nact_regimen if case_summary else "",
            "nact_frequency": case_summary.nact_frequency if case_summary else "",
            "naht_start": case_summary.naht_start_date if case_summary else "",
            "naht_end": case_summary.naht_end_date if case_summary else "",
            "naht_regimen": case_summary.naht_regimen if case_summary else "",
            "naht_frequency": case_summary.naht_frequency if case_summary else "",
            "nast_comments": case_summary.nast_comments if case_summary else "",
            "nast_yes_no": case_summary.nast_yes_no if case_summary else "",
            "clinical_response": case_summary.NACT_Clinical_Tumor_Response_NACT if case_summary else "",
            "onco_counselling": case_summary.onco_psych_counsell_y_n if case_summary else "",
            "onco_psych_comments": case_summary.onco_psych_comments if case_summary else "",
            "nutrition_counselling": case_summary.nutrition_counsell_y_n if case_summary else "",
            "nutrition_comments": case_summary.nutrition_comments if case_summary else "",
            "pretest_counselling": case_summary.pre_test_counsell_y_n if case_summary else "",
            "genetic_test": case_summary.genetic_test_y_n if case_summary else "",
            "genetic_test_date": case_summary.test_report_date if case_summary else "",
            "genetic_test_impression": case_summary.genetic_test_impression if case_summary else "",
            "posttest_counselling": case_summary.post_test_counsell_status_y_n if case_summary else "",
            "genetics_comments": case_summary.genetics_comments if case_summary else "",
            "shared_decision_making": case_summary.shared_decision_making if case_summary else "",
            "mid_nast_workup_y_n": case_summary.mid_nast_workup_y_n if case_summary else "",
            "mid_nast_modality": case_summary.mid_nast_modality if case_summary else "",
            "mid_nast_mammogram_date": case_summary.mid_nast_mammogram_date if case_summary else "",
            "mid_nast_mammogram_focality": case_summary.mid_nast_mammogram_focality if case_summary else "",
            "mid_nast_mammogram_size": case_summary.mid_nast_mammogram_size if case_summary else "",
            "mid_nast_mammogram_nodes": case_summary.mid_nast_mammogram_nodes if case_summary else "",
            "mid_nast_mammogram_contralateral_side_findings": case_summary.mid_nast_mammogram_contralateral_side_findings if case_summary else "",
            "mid_nast_mammogram_clipping": case_summary.mid_nast_mammogram_clipping if case_summary else "",
            "mid_nast_mammogram_quadrant_location": case_summary.mid_nast_mammogram_quadrant_location if case_summary else "",
            "mid_nast_mammogram_clock_position": case_summary.mid_nast_mammogram_clock_position if case_summary else "",
            "mid_nast_cesm_date": case_summary.mid_nast_cesm_date if case_summary else "",
            "mid_nast_cesm_focality": case_summary.mid_nast_cesm_focality if case_summary else "",
            "mid_nast_cesm_size": case_summary.mid_nast_cesm_size if case_summary else "",
            "mid_nast_cesm_nodes": case_summary.mid_nast_cesm_nodes if case_summary else "",
            "mid_nast_cesm_contralateral_side_findings": case_summary.mid_nast_cesm_contralateral_side_findings if case_summary else "",
            "mid_nast_cesm_clipping": case_summary.mid_nast_cesm_clipping if case_summary else "",
            "mid_nast_cesm_quadrant_location": case_summary.mid_nast_cesm_quadrant_location if case_summary else [],
            "mid_nast_cesm_clock_position": case_summary.mid_nast_cesm_clock_position if case_summary else "",
            "mid_nast_extent_of_irregularity": case_summary.mid_nast_extent_of_irregularity if case_summary else "",
            "mid_nast_dcis": case_summary.mid_nast_dcis if case_summary else "",
            "mid_nast_dcis_extent": case_summary.mid_nast_dcis_extent if case_summary else "",
            "mid_nast_workup_comments": case_summary.mid_nast_workup_comments if case_summary else "",
            "post_nast_workup_y_n": case_summary.post_nast_workup_y_n if case_summary else "",
            "post_nast_modality": case_summary.post_nast_modality if case_summary else "",
            "post_nast_mammogram_date": case_summary.post_nast_mammogram_date if case_summary else "",
            "post_nast_mammogram_focality": case_summary.post_nast_mammogram_focality if case_summary else "",
            "post_nast_mammogram_size": case_summary.post_nast_mammogram_size if case_summary else "",
            "post_nast_mammogram_nodes": case_summary.post_nast_mammogram_nodes if case_summary else "",
            "post_nast_mammogram_contralateral_side_findings": case_summary.post_nast_mammogram_contralateral_side_findings if case_summary else "",
            "post_nast_mammogram_clipping": case_summary.post_nast_mammogram_clipping if case_summary else "",
            "post_nast_mammogram_quadrant_location": case_summary.post_nast_mammogram_quadrant_location if case_summary else "",
            "post_nast_mammogram_clock_position": case_summary.post_nast_mammogram_clock_position if case_summary else "",
            "post_nast_cesm_date": case_summary.post_nast_cesm_date if case_summary else "",
            "post_nast_cesm_focality": case_summary.post_nast_cesm_focality if case_summary else "",
            "post_nast_cesm_size": case_summary.post_nast_cesm_size if case_summary else "",
            "post_nast_cesm_nodes": case_summary.post_nast_cesm_nodes if case_summary else "",
            "post_nast_cesm_contralateral_side_findings": case_summary.post_nast_cesm_contralateral_side_findings if case_summary else "",
            "post_nast_cesm_clipping": case_summary.post_nast_cesm_clipping if case_summary else "",
            "post_nast_cesm_quadrant_location": case_summary.post_nast_cesm_quadrant_location if case_summary else [],
            "post_nast_cesm_clock_position": case_summary.post_nast_cesm_clock_position if case_summary else "",
            "post_nast_extent_of_irregularity": case_summary.post_nast_extent_of_irregularity if case_summary else "",
            "post_nast_dcis": case_summary.post_nast_dcis if case_summary else "",
            "post_nast_dcis_extent": case_summary.post_nast_dcis_extent if case_summary else "",
            "post_nast_workup_comments": case_summary.post_nast_workup_comments if case_summary else "",
            "surgery_notes": case_summary.surgery_notes if case_summary else "",
            "surgery_date": case_summary.surgery_date if case_summary else "",
            "location_of_lesion_category": case_summary.location_of_lesion_category if case_summary else "",
            "breast_with_tumor_location_of_lesion": case_summary.breast_with_tumor_location_of_lesion if case_summary else "",
            "type_of_surgery": case_summary.type_of_surgery if case_summary else "",
            "surgery_classification": case_summary.surgery_classification if case_summary else "",
            "nodes_excised_surgery": case_summary.nodes_excised_surgery if case_summary else "",
            "hospital": case_summary.hospital if case_summary else "",
            "surgery_comments": case_summary.surgery_comments if case_summary else "",
            "last_immediate_fup_date": case_summary.last_immediate_fup_date.strftime('%Y-%m-%d') if case_summary.last_immediate_fup_date else "" if case_summary else "",
            "next_immediate_fup_visit_date": case_summary.next_immediate_fup_visit_date.strftime('%Y-%m-%d') if case_summary.next_immediate_fup_visit_date else "" if case_summary else "",
            "reason_complaint": case_summary.reason_complaint if case_summary else "",
            "clinician_advice": case_summary.clinician_advice if case_summary else "",
            "immediate_fup_comments": case_summary.immediate_fup_comments if case_summary else "",
            "last_annual_fup_date": case_summary.last_annual_fup_date.strftime('%Y-%m-%d') if case_summary.last_annual_fup_date else "" if case_summary else "",
            "clinical_examination_findings": case_summary.clinical_examination_findings if case_summary else "",
            "radiation_received": case_summary.radiation_received if case_summary else "",
            "radiation_start_date": case_summary.radiation_start_date if case_summary else "",
            "radiation_finish_date": case_summary.radiation_finish_date if case_summary else "",
            "name_of_hospital": case_summary.name_of_hospital if case_summary else "",
            "radiation_type": case_summary.radiation_type if case_summary else "",
            "rt_technique_3dcrt_fifimrt_rapidarc": case_summary.rt_technique_3dcrt_fifimrt_rapidarc if case_summary else "",
            "dose_fractionation_protocol_conventional_moderate": case_summary.dose_fractionation_protocol_conventional_moderate if case_summary else "",
            "boost_planning_technique_electron_3dcrt_rapidarc": case_summary.boost_planning_technique_electron_3dcrt_rapidarc if case_summary else "",
            "radiation_toxicity": case_summary.radiation_toxicity if case_summary else "",
            "radiation_comments": case_summary.radiation_comments if case_summary else "",
            "radiologyCheckboxes": case_summary.radiologyCheckboxes if case_summary else "",
            "radioDate": case_summary.radioDate.strftime('%Y-%m-%d') if case_summary.radioDate else "" if case_summary else "",
            "radioImpression": case_summary.radioImpression if case_summary else "",
            "otherInvestigationCheckboxes": case_summary.otherInvestigationCheckboxes if case_summary else "",
            "otherTextInput": case_summary.otherTextInput if case_summary else "",
            "otherDate": case_summary.otherDate.strftime('%Y-%m-%d') if case_summary.otherDate else "" if case_summary else "",
            "otherImpression": case_summary.otherImpression if case_summary else "",
            "recurrence_status": case_summary.recurrence_status if case_summary else "",
            "recurrence_type": case_summary.recurrence_type if case_summary else "",
            "recurrence_date": case_summary.recurrence_date.strftime('%Y-%m-%d') if case_summary.recurrence_date else "" if case_summary else "",
            "followup_status": case_summary.followup_status if case_summary else "",
            "date_of_death": case_summary.date_of_death.strftime('%Y-%m-%d') if case_summary.date_of_death else "" if case_summary else "",
            "followup_date": case_summary.followup_date.strftime('%Y-%m-%d') if case_summary.followup_date else "" if case_summary else "",
            "complications": case_summary.complications if case_summary else "",
            "date_complication": case_summary.date_complication if case_summary else "",
            "type_of_post_surgery_complication": case_summary.type_of_post_surgery_complication if case_summary else "",
            "post_surgery_complication_grade": case_summary.post_surgery_complication_grade if case_summary else "",
            "treatment_for_post_surgery_complication": case_summary.treatment_for_post_surgery_complication if case_summary else "",
            "complications_comments": case_summary.complications_comments if case_summary else "",
            "followup_comments": case_summary.followup_comments if case_summary else "",
            "ast_given":  case_summary.ast_given if case_summary else "",
            "type_of_ast":  case_summary.type_of_ast if case_summary else "",
            "act_start_date": case_summary.act_start_date if case_summary else "",
            "act_end_date": case_summary.act_end_date if case_summary else "",
            "act_regimen": case_summary.act_regimen if case_summary else "",
            "act_frequency": case_summary.act_frequency if case_summary else "",
            "aht_start_date": case_summary.aht_start_date if case_summary else "",
            "aht_end_date": case_summary.aht_end_date if case_summary else "",
            "aht_regimen": case_summary.aht_regimen if case_summary else "",
            "aht_frequency": case_summary.aht_frequency if case_summary else "",
            "surgery_block_report_tumor_size": case_summary.surgery_block_report_tumor_size if case_summary else "",
            "focality_on_path": case_summary.focality_on_path if case_summary else "",
            "margin_positivity_frozen": case_summary.margin_positivity_frozen if case_summary else "",
            "surgery_diagnosis": case_summary.surgery_diagnosis if case_summary else "",
            "surgery_block_report_grade": case_summary.surgery_block_report_grade if case_summary else "",
            "sx_block_report_lvi_percent_or_comments": case_summary.sx_block_report_lvi_percent_or_comments if case_summary else "",
            "surgery_block_report_perineural_invasion": case_summary.surgery_block_report_perineural_invasion if case_summary else "",
            "extra_nodal_extension": case_summary.extra_nodal_extension if case_summary else "",
            "pathological_tumor_response": case_summary.pathological_tumor_response if case_summary else "",
            "nodes_excised_sx_histopath": case_summary.nodes_excised_sx_histopath if case_summary else "",
            "palpable_no_of_nodes_removed": case_summary.palpable_no_of_nodes_removed if case_summary else "",
            "palpable_no_of_nodes_positive": case_summary.palpable_no_of_nodes_positive if case_summary else "",
            "surgery_block_report_sentinel_node_number_removed": case_summary.surgery_block_report_sentinel_node_number_removed if case_summary else "",
            "surgery_block_report_sentinel_node_number_positive": case_summary.surgery_block_report_sentinel_node_number_positive if case_summary else "",
            "surgery_block_report_axillary_node_number_removed": case_summary.surgery_block_report_axillary_node_number_removed if case_summary else "",
            "surgery_block_report_axillary_node_number_positive": case_summary.surgery_block_report_axillary_node_number_positive if case_summary else "",
            "other_no_of_nodes_removed": case_summary.other_no_of_nodes_removed if case_summary else "",
            "other_no_of_nodes_positive": case_summary.other_no_of_nodes_positive if case_summary else "",
            "surgery_histopath_comments": case_summary.surgery_histopath_comments if case_summary else "",
            "proms_annual_fup_rate": case_summary.proms_annual_fup_rate if case_summary else "",
            "proms_comments": case_summary.proms_comments if case_summary else "",
            "type_of_nast":case_summary.type_of_nast if case_summary else "",
        }
        return JsonResponse(data)
    
    elif request.method == 'POST':
        try:
            data=json.loads(request.body)
            casesummary.objects.update_or_create(
                patient_id=patient,
                lesion_location=data.get('lesion_location'),
                biopsy_diagnosis=data.get('biopsy_diagnosis'),
                chief_complaint_symptoms=data.get('chief_complaint_symptoms'),
                past_outside_diagnostic_workup_y_n=data.get('past_outside_diagnostic_workup_y_n'),
                podw_mammogram=data.get('podw_mammogram'),
                podw_usg=data.get('podw_usg'),
                podw_petct=data.get('podw_petct'),
                podw_mri=data.get('podw_mri'),
                podw_ctscan=data.get('podw_ctscan'),
                podw_fnac=data.get('podw_fnac'),
                podw_biopsy=data.get('podw_biopsy'),
                podw_receptor_status=data.get('podw_receptor_status'),
                podw_other=data.get('podw_other'),
                podw_comments=data.get('podw_comments'),
                radiology_workup_mammogram=data.get('radiology_workup_mammogram'),
                radiology_workup_usg=data.get('radiology_workup_usg'),
                radiology_workup_cesm=data.get('radiology_workup_cesm'),
                radiology_workup_petct=data.get('radiology_workup_petct'),
                radiology_workup_mri=data.get('radiology_workup_mri'),
                radiology_workup_ctscan=data.get('radiology_workup_ctscan'),
                radiology_workup_other=data.get('radiology_workup_other'),
                radiology_workup_comments=data.get('radiology_workup_comments'),
                clinical_staging_radiology_cT=data.get('cT'),
                clinical_staging_radiology_cN=data.get('cN'),
                fnac_breast_date=data.get('fnac_date') or None,
                fnac_impression=data.get('fnac_impression'),
                date_of_biopsy=data.get('biopsy_date') or None,
                biopsy_impression=data.get('biopsy_impression'),
                tumor_biopsy_er_status = data.get('er_status') or None,
                tumor_biopsy_er_percent = data.get('er_percent') or None,
                tumor_biopsy_pr_status = data.get('pr_status') or None,
                tumor_biopsy_pr_percent = data.get('pr_percent') or None,
                tumor_biopsy_her2_status = data.get('her2_status') or None,
                tumor_biopsy_her2_grade = data.get('her2_percent') or None, 
                tumor_biopsy_fish_status = data.get('fish_status') or None,
                her2_fish_cep17_erbb2_ratio = data.get('fish_percent') or None,
                tumor_biopsy_ki67_percent = data.get('ki67_percent') or None,
                biopsy_histopath_comments = data.get('receptor_comments') or None,
                nast_yes_no=data.get('nast_yes_no') or None,
                type_of_nast=data.get('type_of_nast') or None,
                nact_start_date=data.get('nact_start') or None,
                nact_end_date=data.get('nact_end') or None,
                nact_regimen=data.get('nact_regimen') or None,
                nact_frequency=data.get('nact_frequency') or None,
                naht_start_date=data.get('naht_start') or None,
                naht_end_date=data.get('naht_end') or None,
                naht_regimen=data.get('naht_regimen') or None,
                naht_frequency=data.get('naht_frequency') or None,
                nast_comments=data.get('nast_comments') or None,
                NACT_Clinical_Tumor_Response_NACT=data.get('clinical_response') or None,
                onco_psych_counsell_y_n= data.get('onco_counselling') or None,
                onco_psych_comments=data.get('onco_psych_comments') or None,
                nutrition_counsell_y_n = data.get('nutrition_counselling') or None,
                nutrition_comments = data.get('nutrition_comments') or None,
                pre_test_counsell_y_n = data.get('pretest_counselling') or None,
                genetic_test_y_n = data.get('genetic_test') or None,
                test_report_date = data.get('genetic_test_date') or None,
                genetic_test_impression = data.get('genetic_test_impression') or None,
                post_test_counsell_status_y_n = data.get('posttest_counselling') or None,
                genetics_comments = data.get('genetics_comments') or None,
                shared_decision_making=data.get('shared_decision_making') or None,
                mid_nast_workup_y_n = data.get('mid_nast_workup_y_n') or None,
                mid_nast_modality = data.get('mid_nast_modality') or None,
                mid_nast_mammogram_date = data.get('mid_nast_mammogram_date') or None,
                mid_nast_mammogram_focality = data.get('mid_nast_mammogram_focality') or None,
                mid_nast_mammogram_size = data.get('mid_nast_mammogram_size') or None,
                mid_nast_mammogram_nodes = data.get('mid_nast_mammogram_nodes') or None,
                mid_nast_mammogram_contralateral_side_findings = data.get('mid_nast_mammogram_contralateral_side_findings') or None,
                mid_nast_mammogram_clipping = data.get('mid_nast_mammogram_clipping') or None,
                mid_nast_mammogram_quadrant_location = data.get('mid_nast_mammogram_quadrant_location') or [],
                mid_nast_mammogram_clock_position = data.get('mid_nast_mammogram_clock_position') or None,
                mid_nast_cesm_date = data.get("mid_nast_cesm_date") or None,
                mid_nast_cesm_focality = data.get("mid_nast_cesm_focality") or None,
                mid_nast_cesm_size = data.get("mid_nast_cesm_size") or None,
                mid_nast_cesm_nodes = data.get("mid_nast_cesm_nodes") or None,
                mid_nast_cesm_contralateral_side_findings = data.get("mid_nast_cesm_contralateral_side_findings") or None,
                mid_nast_cesm_clipping = data.get("mid_nast_cesm_clipping") or None,
                mid_nast_cesm_quadrant_location = data.get("mid_nast_cesm_quadrant_location") or [],
                mid_nast_cesm_clock_position = data.get("mid_nast_cesm_clock_position") or None,
                mid_nast_extent_of_irregularity = data.get("mid_nast_extent_of_irregularity") or None,
                mid_nast_dcis = data.get("mid_nast_dcis") or None,
                mid_nast_dcis_extent = data.get("mid_nast_dcis_extent") or None,
                mid_nast_workup_comments = data.get("mid_nast_workup_comments") or None,
                post_nast_workup_y_n = data.get('post_nast_workup_y_n') or None,
                post_nast_modality = data.get('post_nast_modality') or [],
                post_nast_mammogram_date = data.get('post_nast_mammogram_date') or None,
                post_nast_mammogram_focality = data.get('post_nast_mammogram_focality') or None,
                post_nast_mammogram_size = data.get('post_nast_mammogram_size') or None,
                post_nast_mammogram_nodes = data.get('post_nast_mammogram_nodes') or None,
                post_nast_mammogram_contralateral_side_findings = data.get('post_nast_mammogram_contralateral_side_findings') or None,
                post_nast_mammogram_clipping = data.get('post_nast_mammogram_clipping') or None,
                post_nast_mammogram_quadrant_location = data.get('post_nast_mammogram_quadrant_location') or [],
                post_nast_mammogram_clock_position = data.get('post_nast_mammogram_clock_position') or None,
                post_nast_cesm_date = data.get("post_nast_cesm_date") or None,
                post_nast_cesm_focality = data.get("post_nast_cesm_focality") or None,
                post_nast_cesm_size = data.get("post_nast_cesm_size") or None,
                post_nast_cesm_nodes = data.get("post_nast_cesm_nodes") or None,
                post_nast_cesm_contralateral_side_findings = data.get("post_nast_cesm_contralateral_side_findings") or None,
                post_nast_cesm_clipping = data.get("post_nast_cesm_clipping") or None,
                post_nast_cesm_quadrant_location = data.get("post_nast_cesm_quadrant_location") or [],
                post_nast_cesm_clock_position = data.get("post_nast_cesm_clock_position") or None,
                post_nast_extent_of_irregularity = data.get("post_nast_extent_of_irregularity") or None,
                post_nast_dcis = data.get("post_nast_dcis") or None,
                post_nast_dcis_extent = data.get("post_nast_dcis_extent") or None,
                post_nast_workup_comments = data.get("post_nast_workup_comments") or None,
                surgery_notes = data.get("surgery_notes")or None,
                surgery_date = data.get("surgery_date")or None,
                location_of_lesion_category = data.get("location_of_lesion_category")or None,
                breast_with_tumor_location_of_lesion = data.get("breast_with_tumor_location_of_lesion") or None,
                type_of_surgery = data.get("type_of_surgery") or None,
                surgery_classification = data.get("surgery_classification") or None,
                nodes_excised_surgery = data.get("nodes_excised_surgery") or None,
                hospital = data.get("hospital"),
                surgery_comments = data.get("surgery_details_comments"),
                last_immediate_fup_date=data.get("last_immediate_fup_date") or None,
                next_immediate_fup_visit_date=data.get("next_immediate_fup_visit_date") or None,
                reason_complaint=data.get("reason_complaint") or None,
                clinician_advice=data.get("clinician_advice") or None,
                immediate_fup_comments=data.get("immediate_fup_comments") or None,
                last_annual_fup_date=data.get("last_annual_fup_date") or None,
                clinical_examination_findings=data.get("clinical_examination_findings") or None,
                radiation_received=data.get('radiation_received') or None,
                radiation_start_date=data.get('radiation_start_date') or None,
                radiation_finish_date=data.get('radiation_finish_date') or None,
                name_of_hospital=data.get('name_of_hospital') or None,
                radiation_type=data.get('radiation_type') or None,
                rt_technique_3dcrt_fifimrt_rapidarc=data.get('rt_technique_3dcrt_fifimrt_rapidarc') or None,
                dose_fractionation_protocol_conventional_moderate=data.get('dose_fractionation_protocol_conventional_moderate') or None,
                boost_planning_technique_electron_3dcrt_rapidarc=data.get('boost_planning_technique_electron_3dcrt_rapidarc') or None,
                radiation_toxicity=data.get('radiation_toxicity') or None,
                radiation_comments=data.get('radiation_comments') or None,
                radiologyCheckboxes = data.get("radiologyCheckboxes") or None,
                radioDate = data.get("radioDate") or None,
                radioImpression = data.get("radioImpression") or None,
                otherInvestigationCheckboxes = data.get("otherInvestigationCheckboxes") or None,
                otherTextInput = data.get("otherTextInput") or None,
                otherDate = data.get("otherDate") or None,
                otherImpression = data.get("otherImpression") or None,
                recurrence_status = data.get("recurrence_status") or None,
                recurrence_type = data.get("recurrence_type") or None,
                recurrence_date = data.get("recurrence_date") or None,
                followup_status = data.get("followup_status") or None,
                date_of_death = data.get("date_of_death") or None,
                followup_date = data.get("followup_date") or None,
                followup_comments = data.get("followup_comments") or None,
                complications = data.get('complications') or None,
                date_complication = data.get('date_complication') or None,
                type_of_post_surgery_complication = data.get('type_of_post_surgery_complication') or None,
                post_surgery_complication_grade = data.get('post_surgery_complication_grade') or None,
                treatment_for_post_surgery_complication = data.get('treatment_for_post_surgery_complication') or None,
                complications_comments = data.get('complications_comments') or None,
                ast_given=data.get('ast_given')or None,
                type_of_ast=data.get('type_of_ast')or None,
                act_start_date=data.get('act_start_date')or None,
                act_end_date=data.get('act_end_date')or None,
                act_regimen=data.get('act_regimen')or None,
                act_frequency=data.get('act_frequency')or None,
                aht_start_date=data.get('aht_start_date')or None,
                aht_end_date=data.get('aht_end_date')or None,
                aht_regimen=data.get('aht_regimen')or None,
                aht_frequency=data.get('aht_frequency')or None,
                surgery_block_report_tumor_size = data.get("surgery_block_report_tumor_size")or None,
                focality_on_path = data.get("focality_on_path")or None,
                margin_positivity_frozen = data.get("margin_positivity_frozen")or None,
                surgery_diagnosis = data.get("surgery_diagnosis")or None,
                surgery_block_report_grade = data.get("surgery_block_report_grade")or None,
                sx_block_report_lvi_percent_or_comments = data.get("sx_block_report_lvi_percent_or_comments")or None,
                surgery_block_report_perineural_invasion = data.get("surgery_block_report_perineural_invasion")or None,
                extra_nodal_extension = data.get("extra_nodal_extension")or None,
                pathological_tumor_response = data.get("pathological_tumor_response") or None,
                nodes_excised_sx_histopath = data.get("nodes_excised_sx_histopath") or None,
                palpable_no_of_nodes_removed = data.get("palpable_no_of_nodes_removed") or None,
                palpable_no_of_nodes_positive = data.get("palpable_no_of_nodes_positive") or None,
                surgery_block_report_sentinel_node_number_removed = data.get("surgery_block_report_sentinel_node_number_removed") or None,
                surgery_block_report_sentinel_node_number_positive = data.get("surgery_block_report_sentinel_node_number_positive") or None,
                surgery_block_report_axillary_node_number_removed = data.get("surgery_block_report_axillary_node_number_removed") or None,
                surgery_block_report_axillary_node_number_positive = data.get("surgery_block_report_axillary_node_number_positive") or None,
                other_no_of_nodes_removed = data.get("other_no_of_nodes_removed") or None,
                other_no_of_nodes_positive = data.get("other_no_of_nodes_positive") or None,
                surgery_histopath_comments = data.get("surgery_histopath_comments") or None,
                proms_annual_fup_rate = data.get("proms_annual_fup_rate") or None,
                proms_comments = data.get("proms_comments") or None,
            )

            return JsonResponse({'message': 'Patient data saved successfully.'}, status=201)
        
        except Exception as e:
             return JsonResponse({'error': str(e)}, status=400)
    
    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def flight_plan(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        # try:
            flight_plan = flightPlan.objects.filter(patient_id=patient).order_by("-pk")[0]
            data = {
                "shared_decision_making": flight_plan.shared_decision_making,
                "notes_comments": flight_plan.notes_comments,
                "image_data_url": flight_plan.get_image_data_url()
            }
            return JsonResponse(data)
        # except IndexError:
        #     return JsonResponse({'error': 'No flight plan data found for this patient.'}, status=404)

    elif request.method == 'POST':
        try:
            shared_decision_making = request.POST.get("shared_decision_making")
            notes_comments = request.POST.get("notes_comments")
            uploaded_image = request.FILES.get("plan_image")

            new_flight_plan = flightPlan(
                patient=patient,
                shared_decision_making=shared_decision_making,
                notes_comments=notes_comments
            )
            if uploaded_image:
                new_flight_plan.image_data = uploaded_image.read()  
                new_flight_plan.image_content_type = uploaded_image.content_type 
            else:
                new_flight_plan.image_data = None
                new_flight_plan.image_content_type = None

            new_flight_plan.save() 


            return JsonResponse({'message': 'Flight plan data saved successfully.'}, status=201)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def update_patient_form_by_id(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'POST':
        form = PatientBasicInfoForm(request.POST, instance=patient)
        if form.is_valid():
            form.save()
            return redirect('index')
    else:
        form = PatientBasicInfoForm(instance=patient)

    return render(request, 'pccm_website/pccm_details.html', {'form': form})

def update_patient_form_by_file(request):
    file_number = request.GET.get('file_number')

    if not file_number:
        return redirect('update_patient_entry')

    patient = get_object_or_404(PatientBasicInfo, file_number=file_number)

    if request.method == 'POST':
        form = PatientBasicInfoForm(request.POST, instance=patient)
        if form.is_valid():
            form.save()
            return redirect('index')
    else:
        form = PatientBasicInfoForm(instance=patient)

    return render(request, 'pccm_website/pccm_details.html', {'form': form})

def update_patient_entry_view(request):
    if request.method == 'POST':
        patient_id = request.POST.get('patient_id', '').strip()
        file_number = request.POST.get('file_number', '').strip()

        if patient_id:
            return redirect('update_patient_form_by_id', patient_id=int(patient_id))

        elif file_number:
            url = reverse('update_patient_form_by_file')  
            query_string = urlencode({'file_number': file_number})
            return redirect(f"{url}?{query_string}")

        else:
            pass

    return render(request, 'pccm_website/update_patient_entry.html')

# def surgery_bcs_view(request, patient_id):
#     patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

#     if request.method == 'GET':
#         # try:
#             surgery_instance = surgery_bcs.objects.filter(patient_id=patient).order_by("-pk")[0]
#             data = {
#                 "benign_case_type":surgery_instance.benign_case_type if surgery_instance else "",
#                 "other_benign_case_type": surgery_instance.other_benign_case_type if surgery_instance else "",
#                 "type_of_surgery": surgery_instance.type_of_surgery if surgery_instance else "",
#                 "surgery_classification": surgery_instance.surgery_classification if surgery_instance else "",
#                 "bcs_type": surgery_instance.bcs_type if surgery_instance else "",
#                 "conventional_surgery_type": surgery_instance.conventional_surgery_type if surgery_instance else "",
#                 "other_conventional_surgery_type": surgery_instance.other_conventional_surgery_type if surgery_instance else "",
#                 "weight_of_tumor_tissue_removed_cs": surgery_instance.weight_of_tumor_tissue_removed_cs if surgery_instance else "",
#                 "volume_of_tissue_specimen_removed_cs": surgery_instance.volume_of_tissue_specimen_removed_cs if surgery_instance else "",
#                 "volume_of_tumor_removed_cs": surgery_instance.volume_of_tumor_removed_cs if surgery_instance else "",
#                 "oncoplastic_surgery_type": surgery_instance.oncoplastic_surgery_type if surgery_instance else "",
#                 "oncoplastic_breast_size": surgery_instance.oncoplastic_breast_size if surgery_instance else "",
#                 "tumor_breast_ratio": surgery_instance.tumor_breast_ratio if surgery_instance else "",
#                 "ptosis_oncoplastic": surgery_instance.ptosis_oncoplastic if surgery_instance else "",
#                 "assessment_of_volume_to_be_replaced": surgery_instance.assessment_of_volume_to_be_replaced if surgery_instance else "",
#                 "type_of_resection": surgery_instance.type_of_resection if surgery_instance else "",
#                 "resection_guidance": surgery_instance.resection_guidance if surgery_instance else "",
#                 "weight_of_tumor_tissue_removed_os": surgery_instance.weight_of_tumor_tissue_removed_os if surgery_instance else "",
#                 "volume_of_tissue_specimen_removed_os": surgery_instance.volume_of_tissue_specimen_removed_os if surgery_instance else "",
#                 "volume_of_tumor_removed_os": surgery_instance.volume_of_tumor_removed_os if surgery_instance else "",
#                 "type_of_local_tissue_rearrangement": surgery_instance.type_of_local_tissue_rearrangement if surgery_instance else "",
#                 "other_type_of_local_tissue": surgery_instance.other_type_of_local_tissue if surgery_instance else "",
#                 "tm_type": surgery_instance.tm_type if surgery_instance else "",
#                 "plan": surgery_instance.plan if surgery_instance else "",
#                 "nac_graft": surgery_instance.nac_graft if surgery_instance else "",
#                 "technique_used_l2": surgery_instance.technique_used_l2 if surgery_instance else "",
#                 "simple_pedicle_type": surgery_instance.simple_pedicle_type if surgery_instance else "",
#                 "complex_tumor_filled_type": surgery_instance.complex_tumor_filled_type if surgery_instance else "",
#                 "type_of_complex_primary_pedicle": surgery_instance.type_of_complex_primary_pedicle if surgery_instance else "",
#                 "complex_primary_others": surgery_instance.complex_primary_others if surgery_instance else "",
#                 "type_of_complex_secondary_pedicle": surgery_instance.type_of_complex_secondary_pedicle if surgery_instance else "",
#                 "complex_secondary_others": surgery_instance.complex_secondary_others if surgery_instance else "",
#                 "technique_used_l2_bwtt": surgery_instance.technique_used_l2_bwtt if surgery_instance else "",
#                 "skin_incision_bwot": surgery_instance.skin_incision_bwot if surgery_instance else "",
#                 "pedicle_used_bwot": surgery_instance.pedicle_used_bwot if surgery_instance else "",
#                 "nac_no_tumor": surgery_instance.nac_no_tumor if surgery_instance else "",
#                 "drains_used": surgery_instance.drains_used if surgery_instance else "",
#                 "pf_used_type": surgery_instance.pf_used_type if surgery_instance else "",
#                 "dual_flap": surgery_instance.dual_flap if surgery_instance else "",
#                 "multiple_flap": surgery_instance.multiple_flap if surgery_instance else "",
#                 "no_of_flaps": surgery_instance.no_of_flaps if surgery_instance else "",
#                 "no_of_perforators_used": surgery_instance.no_of_perforators_used if surgery_instance else "",
#                 "s_m_arterial_flap": surgery_instance.s_m_arterial_flap if surgery_instance else "",
#                 "size_of_flaps_cms": surgery_instance.size_of_flaps_cms if surgery_instance else "",
#                 "weight_of_flap_gms": surgery_instance.weight_of_flap_gms if surgery_instance else "",
#                 "flap_vascularity_assessed_by": surgery_instance.flap_vascularity_assessed_by if surgery_instance else "",
#                 "flap_vascularity_others": surgery_instance.flap_vascularity_others if surgery_instance else "",
#                 "flap_assessment": surgery_instance.flap_assessment if surgery_instance else "",
#                 "tumor_distance_from_nipple_sx": surgery_instance.tumor_distance_from_nipple_sx if surgery_instance else "",
#                 "distance_from_im_crease_lower_quadrant_tumor_sx":surgery_instance.distance_from_im_crease_lower_quadrant_tumor_sx if surgery_instance else "",
#                 "tethering_skin":surgery_instance.tethering_skin if surgery_instance else "",
#                 "other_pf_sx_details":surgery_instance.other_pf_sx_details if surgery_instance else "",
#                 "perfusion_percentage":surgery_instance.perfusion_percentage if surgery_instance else "",
#                 "icg_perf":surgery_instance.icg_perf if surgery_instance else "",
#                 "type_of_incision":surgery_instance.type_of_incision if surgery_instance else "",
#                 "enter_the_data_if_any_other_incision_is_given":surgery_instance.enter_the_data_if_any_other_incision_is_given if surgery_instance else "",
#                 "type_of_contralateral_symmetrisation_surgery":surgery_instance.type_of_contralateral_symmetrisation_surgery if surgery_instance else "",
#                 "type_of_contralateral_symmetrisation_others":surgery_instance.type_of_contralateral_symmetrisation_others if surgery_instance else "",
#                 "wt_vol_of_tissue_specimen_removed_gms_cc":surgery_instance.wt_vol_of_tissue_specimen_removed_gms_cc if surgery_instance else "",
#                 "nodes_palpable":surgery_instance.nodes_palpable if surgery_instance else "",
#                 "sentinel_lymph_node_biopsy_guided_by":surgery_instance.sentinel_lymph_node_biopsy_guided_by if surgery_instance else "",
#                 "sample_sent_for_frozen_biopsy":surgery_instance.sample_sent_for_frozen_biopsy if surgery_instance else "",
#                 "nodes_fnac_done": surgery_instance.nodes_fnac_done if surgery_instance else "",
#                 "nodes_fnac_status": surgery_instance.nodes_fnac_status if surgery_instance else "",
#                 "nodes_excised": surgery_instance.nodes_excised if surgery_instance else "",
#                 "nodes_excised_others": surgery_instance.nodes_excised_others if surgery_instance else "",
#                 "sentinel_nodes_excised": surgery_instance.sentinel_nodes_excised if surgery_instance else "",
#                 "sentinel_nodes_positive": surgery_instance.sentinel_nodes_positive if surgery_instance else "",
#                 "palpable_nodes_excised": surgery_instance.palpable_nodes_excised if surgery_instance else "",
#                 "palpable_nodes_positive": surgery_instance.palpable_nodes_positive if surgery_instance else "",
#                 "other_nodes_excised": surgery_instance.other_nodes_excised if surgery_instance else "",
#                 "other_nodes_positive": surgery_instance.other_nodes_positive if surgery_instance else "",
#                 "axillary_nodes_excised": surgery_instance.axillary_nodes_excised if surgery_instance else "",
#                 "axillary_nodes_positive": surgery_instance.axillary_nodes_positive if surgery_instance else "",
#                 "levels_of_lymph_nodes_excised": surgery_instance.levels_of_lymph_nodes_excised if surgery_instance else "",
#                 "method_of_labelling_sentinel_node": surgery_instance.method_of_labelling_sentinel_node if surgery_instance else "",
#                 "sentinel_label_others": surgery_instance.sentinel_label_others if surgery_instance else "",
#                 "drain_insertion":surgery_instance.drain_insertion if surgery_instance else "",
#                 "specimen_mammography_done":surgery_instance.specimen_mammography_done if surgery_instance else "",
#                 "cosmetic_score_lt_breast":surgery_instance.cosmetic_score_lt_breast if surgery_instance else "",
#                 "cosmetic_score_rt_breast":surgery_instance.cosmetic_score_rt_breast if surgery_instance else "",
#                 "hospital_stay_duration_days":surgery_instance.hospital_stay_duration_days if surgery_instance else "",
#                 "complications":surgery_instance.complications if surgery_instance else "",
#                 "date_of_complications_reported":surgery_instance.date_of_complications_reported if surgery_instance else "",
#                 "type_of_post_surgery_complication": surgery_instance.type_of_post_surgery_complication if surgery_instance else "",
#                 "post_surgery_complication_grade": surgery_instance.post_surgery_complication_grade if surgery_instance else "",
#                 "complication_category": surgery_instance.complication_category if surgery_instance else "",
#                 "treatment_type": surgery_instance.treatment_type if surgery_instance else "",
#                 "treatment_for_post_surgery_complication": surgery_instance.treatment_for_post_surgery_complication if surgery_instance else "",
#                 "reexcision_or_immediate_resurgery": surgery_instance.reexcision_or_immediate_resurgery if surgery_instance else "",
#                 "comments": surgery_instance.comments if surgery_instance else "",
#                 "breast_without_tumor": surgery_instance.breast_without_tumor if surgery_instance else "",
#                 "clock_position_lesion1": surgery_instance.clock_position_lesion1 if surgery_instance else "",
#                 "clock_position_of_lesion_2": surgery_instance.clock_position_of_lesion_2 if surgery_instance else "",
#                 "second_quadrant_lesion_location_within_the_breast": surgery_instance.second_quadrant_lesion_location_within_the_breast if surgery_instance else "",
#                 "lesion_location_within_the_breast": surgery_instance.lesion_location_within_the_breast if surgery_instance else "",
#                 "breast_with_tumor_location_of_lesion": surgery_instance.breast_with_tumor_location_of_lesion if surgery_instance else "",
#                 "location_of_lesion_category": surgery_instance.location_of_lesion_category if surgery_instance else "",
#                 "surgery_notes": surgery_instance.surgery_notes if surgery_instance else "",
#                 "past_breast_surgical_history": surgery_instance.past_breast_surgical_history if surgery_instance else "",
#                 "past_breast_surgical_history_details": surgery_instance.past_breast_surgical_history_details if surgery_instance else "",
#                 "diagnosis": surgery_instance.diagnosis if surgery_instance else "",
#                 "anaesthetist_name": surgery_instance.anaesthetist_name if surgery_instance else "",
#                 "surgery_date": surgery_instance.surgery_date.strftime('%Y-%m-%d') if surgery_instance.surgery_date else "",
#                 "hospital": surgery_instance.hospital if surgery_instance else "",
#                 "hospital_others": surgery_instance.hospital_others if surgery_instance else "",
#                 "breast_tumor_classification": surgery_instance.breast_tumor_classification if surgery_instance else "",
#                 "reduction_mammoplasty": surgery_instance.reduction_mammoplasty if surgery_instance else "",
#                 "nipple_areola_complex_bwt": surgery_instance.nipple_areola_complex_bwt if surgery_instance else "",
#                 "sternal_notch_to_nipple_distance_cms_sx": surgery_instance.sternal_notch_to_nipple_distance_cms_sx if surgery_instance else "",
#             }
#             return JsonResponse(data)

#     elif request.method == 'POST':
#         try:
#             data = json.loads(request.body)
#             surgery_bcs.objects.update_or_create(
#                 patient_id=patient,
#                 benign_case_type=data.get('benign_case_type')or None,
#                 other_benign_case_type=data.get('other_benign_case_type')or None,
#                 type_of_surgery=data.get('type_of_surgery')or None,
#                 surgery_classification=data.get('surgery_classification')or None,
#                 bcs_type=data.get('bcs_type')or None,
#                 conventional_surgery_type=data.get('conventional_surgery_type')or None,
#                 other_conventional_surgery_type=data.get('other_conventional_surgery_type')or None,
#                 weight_of_tumor_tissue_removed_cs=data.get('weight_of_tumor_tissue_removed_cs')or None,
#                 volume_of_tissue_specimen_removed_cs=data.get('volume_of_tissue_specimen_removed_cs')or None,
#                 volume_of_tumor_removed_cs=data.get('volume_of_tumor_removed_cs')or None,
#                 oncoplastic_surgery_type = data.get('oncoplastic_surgery_type')or None,
#                 oncoplastic_breast_size = data.get('oncoplastic_breast_size')or None,
#                 tumor_breast_ratio = data.get('tumor_breast_ratio')or None,
#                 ptosis_oncoplastic = data.get('ptosis_oncoplastic')or None,
#                 assessment_of_volume_to_be_replaced = data.get('assessment_of_volume_to_be_replaced')or None,
#                 type_of_resection = data.get('type_of_resection')or None,
#                 resection_guidance = data.get('resection_guidance')or None,
#                 weight_of_tumor_tissue_removed_os = data.get('weight_of_tumor_tissue_removed_os')or None,
#                 volume_of_tissue_specimen_removed_os = data.get('volume_of_tissue_specimen_removed_os')or None,
#                 volume_of_tumor_removed_os = data.get('volume_of_tumor_removed_os')or None,
#                 type_of_local_tissue_rearrangement = data.get('type_of_local_tissue_rearrangement')or None,
#                 other_type_of_local_tissue=data.get('other_type_of_local_tissue')or None,
#                 tm_type= data.get('tm_type')or None,
#                 plan = data.get('plan')or None,
#                 nac_graft = data.get('nac_graft')or None,
#                 technique_used_l2 = data.get('technique_used_l2')or None,
#                 simple_pedicle_type = data.get('simple_pedicle_type')or None,
#                 complex_tumor_filled_type = data.get('complex_tumor_filled_type')or None,
#                 type_of_complex_primary_pedicle = data.get('type_of_complex_primary_pedicle')or None,
#                 complex_primary_others = data.get('complex_primary_others')or None,
#                 type_of_complex_secondary_pedicle = data.get('type_of_complex_secondary_pedicle')or None,
#                 complex_secondary_others = data.get('complex_secondary_others')or None,
#                 nipple_areola_complex_bwt = data.get('nipple_areola_complex_bwt')or None,
#                 sternal_notch_to_nipple_distance_cms_sx = data.get('sternal_notch_to_nipple_distance_cms_sx')or None,
#                 reduction_mammoplasty = data.get('reduction_mammoplasty')or None,
#                 technique_used_l2_bwtt = data.get('technique_used_l2_bwtt')or None,
#                 skin_incision_bwot = data.get('skin_incision_bwot')or None,
#                 pedicle_used_bwot = data.get('pedicle_used_bwot')or None,
#                 nac_no_tumor = data.get('nac_no_tumor')or None,
#                 drains_used = data.get('drains_used')or None,
#                 pf_used_type = data.get('pf_used_type')or None,
#                 dual_flap = data.get('dual_flap')or None,
#                 multiple_flap = data.get('multiple_flap')or None,
#                 no_of_flaps = data.get('no_of_flaps')or None,
#                 no_of_perforators_used = data.get('no_of_perforators_used')or None,
#                 s_m_arterial_flap=data.get('s_m_arterial_flap')or None,
#                 size_of_flaps_cms=data.get('size_of_flaps_cms')or None,
#                 weight_of_flap_gms=data.get('weight_of_flap_gms')or None,
#                 flap_vascularity_assessed_by=data.get('flap_vascularity_assessed_by')or None,
#                 flap_vascularity_others=data.get('flap_vascularity_others')or None,
#                 flap_assessment=data.get('flap_assessment')or None,
#                 tumor_distance_from_nipple_sx=data.get('tumor_distance_from_nipple_sx') or None,
#                 distance_from_im_crease_lower_quadrant_tumor_sx=data.get('distance_from_im_crease_lower_quadrant_tumor_sx') or None,
#                 tethering_skin=data.get('tethering_skin') or None,
#                 other_pf_sx_details=data.get('other_pf_sx_details') or None,
#                 perfusion_percentage=data.get('perfusion_percentage') or None,
#                 icg_perf=data.get('icg_perf') or None,
#                 type_of_incision=data.get('type_of_incision')or None,
#                 enter_the_data_if_any_other_incision_is_given=data.get('enter_the_data_if_any_other_incision_is_given')or None,
#                 type_of_contralateral_symmetrisation_surgery=data.get('type_of_contralateral_symmetrisation_surgery')or None,
#                 type_of_contralateral_symmetrisation_others=data.get('type_of_contralateral_symmetrisation_others')or None,
#                 wt_vol_of_tissue_specimen_removed_gms_cc=data.get('wt_vol_of_tissue_specimen_removed_gms_cc')or None,
#                 nodes_palpable=data.get('nodes_palpable')or None,
#                 sentinel_lymph_node_biopsy_guided_by=data.get('sentinel_lymph_node_biopsy_guided_by')or None,
#                 sample_sent_for_frozen_biopsy=data.get('sample_sent_for_frozen_biopsy')or None,
#                 nodes_fnac_done = data.get('nodes_fnac_done') or None,
#                 nodes_fnac_status = data.get('nodes_fnac_status') or None,
#                 nodes_excised = data.get('nodes_excised') or None,
#                 nodes_excised_others = data.get('nodes_excised_others') or None,
#                 palpable_nodes_excised = data.get('palpable_nodes_excised') or None,
#                 palpable_nodes_positive = data.get('palpable_nodes_positive') or None,
#                 sentinel_nodes_positive = data.get('sentinel_nodes_positive') or None,
#                 sentinel_nodes_excised  = data.get('sentinel_nodes_excised') or None,
#                 other_nodes_excised = data.get('other_nodes_excised') or None,
#                 other_nodes_positive = data.get('other_nodes_positive') or None,
#                 axillary_nodes_excised = data.get('axillary_nodes_excised') or None,
#                 axillary_nodes_positive = data.get('axillary_nodes_positive') or None,
#                 levels_of_lymph_nodes_excised = data.get('levels_of_lymph_nodes_excised') or None,
#                 sentinel_label_others=data.get("sentinel_label_others") or None,
#                 method_of_labelling_sentinel_node=data.get("method_of_labelling_sentinel_node") or None,
#                 specimen_mammography_done=data.get("specimen_mammography_done")or None,
#                 cosmetic_score_lt_breast=data.get("cosmetic_score_lt_breast")or None,
#                 drain_insertion=data.get("drain_insertion")or None,
#                 cosmetic_score_rt_breast=data.get("cosmetic_score_rt_breast")or None,
#                 hospital_stay_duration_days=data.get("hospital_stay_duration_days")or None,
#                 complications=data.get("complications")or None,
#                 date_of_complications_reported=data.get("date_of_complications_reported")or None,
#                 type_of_post_surgery_complication = data.get("type_of_post_surgery_complication") or None,
#                 post_surgery_complication_grade = data.get("post_surgery_complication_grade") or None,
#                 complication_category = data.get("complication_category") or None,
#                 treatment_type = data.get("treatment_type") or None,
#                 treatment_for_post_surgery_complication = data.get("treatment_for_post_surgery_complication") or None,
#                 reexcision_or_immediate_resurgery = data.get("reexcision_or_immediate_resurgery") or None,
#                 comments = data.get("comments") or None,
#                 breast_without_tumor = data.get("breast_without_tumor") or None,
#                 clock_position_lesion1 = data.get("clock_position_lesion1") or None,
#                 clock_position_of_lesion_2 = data.get("clock_position_of_lesion_2") or None,
#                 second_quadrant_lesion_location_within_the_breast = data.get("second_quadrant_lesion_location_within_the_breast") or None,
#                 lesion_location_within_the_breast = data.get("lesion_location_within_the_breast") or None,
#                 breast_with_tumor_location_of_lesion = data.get("breast_with_tumor_location_of_lesion") or None,
#                 location_of_lesion_category = data.get("location_of_lesion_category") or None,
#                 surgery_notes = data.get("surgery_notes") or None,
#                 past_breast_surgical_history = data.get("past_breast_surgical_history") or None,
#                 past_breast_surgical_history_details = data.get("past_breast_surgical_history_details") or None,
#                 diagnosis = data.get("diagnosis") or None,
#                 anaesthetist_name = data.get("anaesthetist_name") or None,
#                 surgery_date = data.get("surgery_date") or None,
#                 hospital = data.get("hospital") or None,
#                 hospital_others = data.get("hospital_others") or None,
#                 breast_tumor_classification=data.get("breast_tumor_classification") or None,
#             )
#             return JsonResponse({'message': 'Surgery data saved successfully.'}, status=201)
#         except Exception as e:
#             return JsonResponse({'error': str(e)}, status=400)
#     return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def genetics_view(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        try:
            genetic_instance = genetics.objects.filter(patient_id=patient).order_by("-pk").first()
            if not genetic_instance:
                return JsonResponse({}, status=200)

            data = {
                "file_number": genetic_instance.file_number or "",
                "patient_name": genetic_instance.patient_name or "",
                "gender": genetic_instance.gender or "",
                "age_of_diagnosis": genetic_instance.age_of_diagnosis or "",
                "subtype": genetic_instance.subtype or "",
                "report_id": genetic_instance.report_id or "",
                "breast_cancer_treatment_stage": genetic_instance.breast_cancer_treatment_stage or "",
                "indication_test": genetic_instance.indication_test or "",
                "pre_test_counsell_y_n": genetic_instance.pre_test_counsell_y_n or "",
                "counselling_date": genetic_instance.counselling_date or "",
                "sample_collection_date": genetic_instance.sample_collection_date or "",
                "test_report_date": genetic_instance.test_report_date or "",
                "test_centre_1": genetic_instance.test_centre_1 or "",
                "test_type_1": genetic_instance.test_type_1 or "",
                "test_id": genetic_instance.test_id or "",
                "consent_test": genetic_instance.consent_test or "",
                "mutated_genes": genetic_instance.mutated_genes or "",
                "pathogenic_mutation_y_n": genetic_instance.pathogenic_mutation_y_n or "",
                "pathogenic_mutated_gene": genetic_instance.pathogenic_mutated_gene or "",
                "post_test_counselling_requirement_y_n_p": genetic_instance.post_test_counselling_requirement_y_n_p or "",
                "date_post_counselling": genetic_instance.date_post_counselling or "",
                "primary_cancer_diagnosis": genetic_instance.primary_cancer_diagnosis or "",
                "sample_type": genetic_instance.sample_type or "",
                "project_yes_no": genetic_instance.project_yes_no or "",
                "comments": genetic_instance.comments or "",
                "file_path_reports": genetic_instance.file_path_reports or "",
                "pedigree_register": genetic_instance.pedigree_register or "",
                "cascade_id": genetic_instance.cascade_id or "",
                "gene_mutated": genetic_instance.gene_mutated or "",
                "chromosome_genomice_coord": genetic_instance.chromosome_genomice_coord or "",
                "cdna_change": genetic_instance.cdna_change or "",
                "protein_hugo": genetic_instance.protein_hugo or "",
                "region_affected": genetic_instance.region_affected or "",
                "type_mutation": genetic_instance.type_mutation or "",
                "zygosity": genetic_instance.zygosity or "",
                "primary_classification": genetic_instance.primary_classification or "",
                "mrna_reference": genetic_instance.mrna_reference or "",
                "reclassification_y_n": genetic_instance.reclassification_y_n or "",
                "reclassified_class": genetic_instance.reclassified_class or "",
                "reclassified_report_date": genetic_instance.reclassified_report_date or "",
                "test_centre_2": genetic_instance.test_centre_2 or "",
                "test_type_2": genetic_instance.test_type_2 or "",
                "test_code": genetic_instance.test_code or "",
                "genes": genetic_instance.genes or "",
                "secondary_genes": genetic_instance.secondary_genes or "",
                "sequencing_type": genetic_instance.sequencing_type or "",
                "data_versions": genetic_instance.data_versions or "",
                "index_cascade_relationship_degree": genetic_instance.index_cascade_relationship_degree or "",
                "index_cascade_relationship": genetic_instance.index_cascade_relationship or "",
                "index_cascade_relationship_maternal_paternal": genetic_instance.index_cascade_relationship_maternal_paternal or "",
                "family_history_cancer": genetic_instance.family_history_cancer or "",
            }
            return JsonResponse(data)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
            genetics.objects.update_or_create(
                patient_id=patient,
                defaults={
                    "file_number": data.get('file_number') or None,
                    "patient_name": data.get('patient_name') or None,
                    "gender": data.get('gender') or None,
                    "age_of_diagnosis": data.get('age_of_diagnosis') or None,
                    "subtype": data.get('subtype') or None,
                    "report_id": data.get('report_id') or None,
                    "breast_cancer_treatment_stage": data.get('breast_cancer_treatment_stage') or None,
                    "indication_test": data.get('indication_test') or None,
                    "pre_test_counsell_y_n": data.get('pre_test_counsell_y_n') or None,
                    "counselling_date": data.get('counselling_date') or None,
                    "sample_collection_date": data.get('sample_collection_date') or None,
                    "test_report_date": data.get('test_report_date') or None,
                    "test_centre_1": data.get('test_centre_1') or None,
                    "test_type_1": data.get('test_type_1') or None,
                    "test_id": data.get('test_id') or None,
                    "consent_test": data.get('consent_test') or None,
                    "mutated_genes": data.get('mutated_genes') or None,
                    "pathogenic_mutation_y_n": data.get('pathogenic_mutation_y_n') or None,
                    "pathogenic_mutated_gene": data.get('pathogenic_mutated_gene') or None,
                    "post_test_counselling_requirement_y_n_p": data.get('post_test_counselling_requirement_y_n_p') or None,
                    "date_post_counselling": data.get('date_post_counselling') or None,
                    "primary_cancer_diagnosis": data.get('primary_cancer_diagnosis') or None,
                    "sample_type": data.get('sample_type') or None,
                    "project_yes_no": data.get('project_yes_no') or None,
                    "comments": data.get('comments') or None,
                    "file_path_reports": data.get('file_path_reports') or None,
                    "pedigree_register": data.get('pedigree_register') or None,
                    "cascade_id": data.get('cascade_id') or None,
                    "gene_mutated": data.get("gene_mutated") or None,
                    "chromosome_genomice_coord": data.get("chromosome_genomice_coord") or None,
                    "cdna_change": data.get("cdna_change") or None,
                    "protein_hugo": data.get("protein_hugo") or None,
                    "region_affected": data.get("region_affected") or None,
                    "type_mutation": data.get("type_mutation") or None,
                    "zygosity": data.get("zygosity") or None,
                    "primary_classification": data.get("primary_classification") or None,
                    "mrna_reference": data.get("mrna_reference") or None,
                    "reclassification_y_n": data.get("reclassification_y_n") or None,
                    "reclassified_class": data.get("reclassified_class") or None,
                    "reclassified_report_date": data.get("reclassified_report_date") or None,
                    "test_centre_2": data.get("test_centre_2") or None,
                    "test_type_2": data.get("test_type_2") or None,
                    "test_code": data.get("test_code") or None,
                    "genes": data.get("genes") or None,
                    "secondary_genes": data.get("secondary_genes") or None,
                    "sequencing_type": data.get("sequencing_type") or None,
                    "data_versions": data.get("data_versions") or None,
                    "index_cascade_relationship_degree": data.get("index_cascade_relationship_degree") or None,
                    "index_cascade_relationship": data.get("index_cascade_relationship") or None,
                    "index_cascade_relationship_maternal_paternal": data.get("index_cascade_relationship_maternal_paternal") or None,
                    "family_history_cancer": data.get("family_history_cancer") or None,
                }
            )
            return JsonResponse({'message': 'Genetics data saved successfully.'}, status=201)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def radiology(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        radiology = Radiology.objects.filter(patient_id=patient).order_by("-pk").first()
        if not radiology:
            return JsonResponse({"error": "No radiology record found"}, status=404)

        # Convert model fields to dict safely
        data = {field.name: getattr(radiology, field.name, "") or "" 
                for field in Radiology._meta.get_fields() 
                if field.concrete and not field.many_to_many and not field.is_relation}

        return JsonResponse(data, safe=False)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Update or create a single radiology record for this patient
            obj, created = Radiology.objects.update_or_create(
                patient_id=patient,
                defaults={key: (value or None) for key, value in data.items()}
            )

            if created:
                return JsonResponse(
                    {'message': f'Radiology record created successfully with ID {obj.pk}.'},
                    status=201
                )
            else:
                return JsonResponse(
                    {'message': f'Radiology record updated successfully (ID {obj.pk}).'},
                    status=200
                )

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)
    
# def surgery(request,patient_id):
#     patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

#     if request.method=='GET':
        
#         surgery=surgery.objects.filter(patient_id=patient).order_by("-pk")[0]
#         data={

#             "breast_tumor_classification":surgery.breast_tumor_classification if surgery else "",
#             "hospital_oncosurgery":surgery.hospital_oncosurgery if surgery else "",
#             "hospital_oncosurgery_others":surgery.hospital_oncosurgery_others if surgery else "",
#             "oncosurgery_date_of_surgery": surgery.oncosurgery_date_of_surgery.strftime('%Y-%m-%d') if surgery.oncosurgery_date_of_surgery else "",
#             "oncosurgery_anaesthetist_name":surgery.oncosurgery_anaesthetist_name if surgery else "",
#             "oncosurgery_diagnosis":surgery.oncosurgery_diagnosis if surgery else "",
#             "oncosurgery_past_breast_surgical_history":surgery.oncosurgery_past_breast_surgical_history if surgery else "",
#             "oncosurgery_past_breast_surgical_history_details":surgery.oncosurgery_past_breast_surgical_history_details if surgery else "",
#             "oncosurgery_surgery_notes":surgery.oncosurgery_surgery_notes if surgery else "",
#             "breast_with_tumor_location_of_lesion":surgery.breast_with_tumor_location_of_lesion if surgery else "",
#             "breast_without_tumor":surgery.breast_without_tumor if surgery else "",
#             "location_of_lesion_category":surgery.location_of_lesion_category if surgery else "",
#             "lesion_1_quadrant_location":surgery.lesion_1_quadrant_location if surgery else "",
#             "lesion_2_quadrant_location":surgery.lesion_2_quadrant_location if surgery else "",
#             "clock_position_of_lesion_1":surgery.clock_position_of_lesion_1 if surgery else "",
#             "clock_position_of_lesion_2":surgery.clock_position_of_lesion_2 if surgery else "",
#             "benign_case_type":surgery.benign_case_type if surgery else "",
#             "benign_case_type_others":surgery.benign_case_type_others if surgery else "",
#             "surgery_type":surgery.surgery_type if surgery else "",
#             "surgery_classification":surgery.surgery_classification if surgery else "",
#             "mastectomy_type":surgery.mastectomy_type if surgery else "",
#             "mastectomy_breast_size":surgery.mastectomy_breast_size if surgery else "",
#             "wt_of_tumor_tissue_removed_gms":surgery.wt_of_tumor_tissue_removed_gms if surgery else "",
#             "vol_of_tissue_specimen_removed_cms_sx":surgery.vol_of_tissue_specimen_removed_cms_sx if surgery else "",
#             "vol_of_tumor_removed_cms_sx":surgery.vol_of_tumor_removed_cms_sx if surgery else "",
# 	    "whole_breast_reconstruction_type": surgery.whole_breast_reconstruction_type if surgery else "",
#             "implant_type": surgery.implant if surgery else "",
#             "type_of_implant_others":surgery.type_of_implant_others if surgery else "",
#             "implant_texture": surgery.implant_texture if surgery else "",
#             "ibr_implant_brand":surgery.ibr_implant_brand if surgery else "",
#             "implant_material": surgery.implant_material if surgery else "",
#             "implant_material_others": surgery.implant_material_others if surgery else "",
#             "ibr_volume_size_of_implant":surgery.ibr_volume_size_of_implant if surgery else "",
#             "implant_sling_details":surgery.implant_sling_details if surgery else "",
# 	    "flap_types":surgery.flap_types if surgery else "",
#             "flap_type_others":surgery.biopsy_diagnosis if surgery else "",
#             "fbr_no_of_flaps":surgery.fbr_no_of_flaps if surgery else "",
#             "fbr_size_of_flap_cms":surgery.fbr_size_of_flap_cms if surgery else "",
#             "fbr_weight_of_flaps_gms":surgery.fbr_weight_of_flaps_gms if surgery else "",
#             "flap_vascularity":surgery.flap_vascularity if surgery else "",
#             "flap_vascularity_others":surgery.flap_vascularity_others if surgery else "",
#             "flap_assessment":surgery.flap_assessment if surgery else "",
# 	    "type_of_combination_flaps":surgery.type_of_combination_flaps if surgery else "",
#             "perforator_flap":surgery.perforator_flap if surgery else "",
#             "dual_perforator_flap_others":surgery.dual_perforator_flap_others if surgery else "",
#             "multiple_perforator_flap_others":surgery.multiple_perforator_flap_others if surgery else "",
#             "type_of_combination":surgery.type_of_combination if surgery else "",
#             "no_of_flaps":surgery.no_of_flaps if surgery else "",
#             "size_of_flaps_cms":surgery.size_of_flaps_cms if surgery else "",
#             "weight_of_flaps_gms":surgery.weight_of_flaps_gms if surgery else "",
#             "ifbr_flap_vascularity":surgery.ifbr_flap_vascularity if surgery else "",
#             "ifbr_flap_vascularity_others":surgery.ifbr_flap_vascularity_others if surgery else "",
#             "ifbr_flap_assessment":surgery.ifbr_flap_assessment if surgery else "",
#             "ifbr_implant_type":surgery.ifbr_implant_type if surgery else "",
#             "ifbr_type_of_implant_others":surgery.ifbr_type_of_implant_others if surgery else "",
#             "ifbr_implant_texture":surgery.ifbr_implant_texture if surgery else "",
#             "implant_brand":surgery.implant_brand if surgery else "",
#             "ifbr_implant_material":surgery.ifbr_implant_material if surgery else "",
#             "ifbr_implant_material_others":surgery.ifbr_implant_material_others if surgery else "",
#             "volume_size_of_implant":surgery.volume_size_of_implant if surgery else "",
#             "implant_sling_details":surgery.implant_sling_details if surgery else "",
# 	    "icg_done":surgery.icg_done if surgery else "",
#             "perfusion_percentage":surgery.perfusion_percentage if surgery else "",
#             "incision_type":surgery.incision_type if surgery else "",
#             "enter_the_data_if_any_other_incision_is_given":surgery.enter_the_data_if_any_other_incision_is_given if surgery else "",
#             "symmetry_surgery":surgery.symmetry_surgery if surgery else "",
#             "contralateral_symmetrisation_surgery_others":surgery.contralateral_symmetrisation_surgery_others if surgery else "",
#             "wt_vol_of_tissue_specimen_removedgms_cc":surgery.wt_vol_of_tissue_specimen_removedgms_cc if surgery else "",
#             "technique":surgery.technique if surgery else "",
#             "skin_incision":surgery.skin_incision if surgery else "",
#             "skin_incision_others":surgery.skin_incision_others if surgery else "",
#             "pedicle_used":surgery.pedicle_used if surgery else "",
#             "nippleareola_complex":surgery.nippleareola_complex if surgery else "",
#             "drains_used":surgery.drains_used if surgery else "",
# 	    "mastectomy_type":surgery.mastectomy_type if surgery else "",
#             "breast_size":surgery.breast_size if surgery else "",
#             "pm_wt_of_tumor_tissue_removed_gms":surgery.pm_wt_of_tumor_tissue_removed_gms if surgery else "",
#             "pm_vol_of_tissue_specimen_removed_cms_sx":surgery.pm_vol_of_tissue_specimen_removed_cms_sx if surgery else "",
#             "pm_other_details":surgery.pm_other_details if surgery else "",
# 	    "Nodes_palpable":surgery.Nodes_palpable if surgery else "",
#             "slnb_guided":surgery.slnb_guided if surgery else "",
#             "nodes_fnac":surgery.nodes_fnac if surgery else "",
#             "nodes_fnac_status":surgery.nodes_fnac_status if surgery else "",
#             "lymph_levels":surgery.nodes_excised if surgery else "",
#             "nodes_excised":surgery.nodes_excised if surgery else "",
#             "sentinel_label":surgery.sentinel_label if surgery else "",
#             "drain_insertion":surgery.drain_insertion if surgery else "",
#             "specimen_mammo":surgery.specimen_mammo if surgery else "",
#             "cosmetic_left":surgery.cosmetic_left if surgery else "",

#             "cosmetic_right":surgery.cosmetic_right if surgery else "",
#             "sample_sent_for_frozen_biopsy":surgery.sample_sent_for_frozen_biopsy if surgery else "",

#             "nodes_excised_others":surgery.nodes_excised_others if surgery else "",
#             "palpable_nodes_excised":surgery.palpable_nodes_excised if surgery else "",
#             "palpable_nodes_positive":surgery.palpable_nodes_positive if surgery else "",
#             "number_of_sentinel_nodes_excised":surgery.number_of_sentinel_nodes_excised if surgery else "",
#             "number_of_sentinel_nodes_positive":surgery.number_of_sentinel_nodes_positive if surgery else "",
#             "number_of_axillary_nodes_excised":surgery.number_of_axillary_nodes_excised if surgery else "",
#             "number_of_positive_axillary_nodes":surgery.number_of_positive_axillary_nodes if surgery else "",
#             "others_no_of_nodes_excised":surgery.others_no_of_nodes_excised if surgery else "",
#             "others_no_of_nodes_positive":surgery.others_no_of_nodes_positive if surgery else "",
# "complication":surgery.complication if surgery else "",
#             "date_complcation": surgery.date_complcation.strftime('%Y-%m-%d') if surgery.date_complcation else "",
#             "type_of_complications":surgery.type_of_complications if surgery else "",
#             "post_surgery_complication_grade":surgery.post_surgery_complication_grade if surgery else "",
#             "complication_category":surgery.complication_category if surgery else "",
#             "treatment_type":surgery.treatment_type if surgery else "",
#             "treatment_for_post_surgery_complication":surgery.treatment_for_post_surgery_complication if surgery else "",
#             "re_excision_surgery":surgery.re_excision_surgery if surgery else "",
#             "comments":surgery.comments if surgery else "",
#     }
#         return JsonResponse(data)
#     elif request.method == 'POST':
#         try:
#             data=json.loads(request.body)
#             surgery.objects.update_or_create(
#                 patient_id=patient,
#                 hospital_oncosurgery = data.get('hospital_oncosurgery') or None,
#                 hospital_oncosurgery_others = data.get('hospital_oncosurgery_others') or None,
#                 oncosurgery_date_of_surgery = data.get('oncosurgery_date_of_surgery') or None,
#                 oncosurgery_anaesthetist_name = data.get('oncosurgery_anaesthetist_name') or None,
#                 oncosurgery_diagnosis = data.get('oncosurgery_diagnosis') or None,
#                 oncosurgery_past_breast_surgical_history = data.get('oncosurgery_past_breast_surgical_history') or None,
#                 oncosurgery_past_breast_surgical_history_details = data.get('oncosurgery_past_breast_surgical_history_details') or None,
#                 oncosurgery_surgery_notes = data.get('oncosurgery_surgery_notes') or None,
#                 breast_with_tumor_location_of_lesion = data.get('breast_with_tumor_location_of_lesion') or None,
#                 breast_without_tumor = data.get('breast_without_tumor') or None,
#                 location_of_lesion_category = data.get('location_of_lesion_category') or None,
#                 lesion_1_quadrant_location = data.get('lesion_1_quadrant_location') or None,
#                 lesion_2_quadrant_location = data.get('lesion_2_quadrant_location') or None,
#                 clock_position_of_lesion_1 = data.get('clock_position_of_lesion_1') or None,
#                 clock_position_of_lesion_2 = data.get('clock_position_of_lesion_2') or None,
#                 benign_case_type = data.get('benign_case_type') or None,
#                 benign_case_type_others = data.get('benign_case_type_others') or None,
#                 surgery_type = data.get('surgery_type') or None,
#                 surgery_classification = data.get('surgery_classification') or None,
#                 mastectomy_type = data.get('mastectomy_type') or None,
#                 mastectomy_breast_size = data.get('mastectomy_breast_size') or None,
#                 wt_of_tumor_tissue_removed_gms = data.get('wt_of_tumor_tissue_removed_gms') or None,
#                 vol_of_tissue_specimen_removed_cms_sx = data.get('vol_of_tissue_specimen_removed_cms_sx') or None,
#                 vol_of_tumor_removed_cms_sx = data.get('vol_of_tumor_removed_cms_sx') or None,
# 		whole_breast_reconstruction_type =data.get('whole_breast_reconstruction_type') or None,
#                 implant_type=data.get('implant_type') or None,
#                 type_of_implant_others=data.get('type_of_implant_others') or None,
#                 implant_texture=data.get('implant_texture') or None,
#                 ibr_implant_brand=data.get('ibr_implant_brand') or None,
#                 implant_material=data.get('implant-material') or None,
#                 implant_material_others=data.get('implantmaterialothers') or None,
#                 ibr_volume_size_of_implant=data.get('ibr_volume_size_of_implant') or None,
#                 implant_sling_details=data.get('implant_sling_details') or None,
# 		flap_types=data.get('flap_types') or None,
#                 flap_type_others=data.get('flap_type_others') or None,
#                 fbr_no_of_flaps=data.get('fbr_no_of_flaps') or None,
#                 fbr_size_of_flap_cms=data.get('fbr_size_of_flap_cms') or None,
#                 fbr_weight_of_flaps_gms=data.get('fbr_weight_of_flaps_gms') or None,
#                 flap_vascularity=data.get('flap_vascularity') or None,
#                 flap_vascularity_others=data.get('flap_vascularity_others') or None,
#                 flap_assessment=data.get('flap_assessment') or None,
# 		type_of_combination_flaps = data.get('type_of_combination_flaps') or None,
#                 perforator_flap = data.get('perforator_flap') or None,
#                 dual_perforator_flap_others = data.get('dual_perforator_flap_others') or None,
#                 multiple_perforator_flap_others = data.get('multiple_perforator_flap_others') or None,
#                 type_of_combination = data.get('type_of_combination') or None,
#                 no_of_flaps = data.get('no_of_flaps') or None,
#                 size_of_flaps_cms = data.get('size_of_flaps_cms') or None,
#                 weight_of_flaps_gms = data.get('weight_of_flaps_gms') or None,
#                 ifbr_flap_vascularity = data.get('ifbr_flap_vascularity') or None,
#                 ifbr_flap_vascularity_others = data.get('ifbr_flap_vascularity_others') or None,
#                 ifbr_flap_assessment = data.get('ifbr_flap_assessment') or None,
#                 ifbr_implant_type = data.get('ifbr_implant_type') or None,
#                 ifbr_type_of_implant_others = data.get('ifbr_type_of_implant_others') or None,
#                 ifbr_implant_texture = data.get('ifbr_implant_texture') or None,
#                 implant_brand = data.get('implant_brand') or None,
#                 ifbr_implant_material = data.get('ifbr_implant_material') or None,
#                 ifbr_implant_material_others = data.get('ifbr_implant_material_others') or None,
#                 volume_size_of_implant = data.get('volume_size_of_implant') or None,
#                 implant_sling_details = data.get('implant_sling_details') or None,
# 		icg_done=data.get('icg_done') or None,
#                 perfusion_percentage=data.get('perfusion_percentage') or None,
#                 incision_type=data.get('incision_type') or None,
#                 enter_the_data_if_any_other_incision_is_given=data.get('enter_the_data_if_any_other_incision_is_given') or None,
#                 symmetry_surgery=data.get('symmetry_surgery') or None,
#                 contralateral_symmetrisation_surgery_others=data.get('contralateral_symmetrisation_surgery_others') or None,
#                 wt_vol_of_tissue_specimen_removedgms_cc=data.get('wt_vol_of_tissue_specimen_removedgms_cc') or None,
#                 technique=data.get('technique') or None,
#                 skin_incision=data.get('skin_incision') or None,
#                 skin_incision_others=data.get('skin_incision_others') or None,
#                 pedicle_used=data.get('pedicle_used') or None,
#                 nippleareola_complex=data.get('nippleareola_complex') or None,
#                 drains_used=data.get('drains_used') or None,
# 		mastectomy_type=data.get('mastectomy_type') or None,
#                 breast_size=data.get('breast_size') or None,
#                 pm_wt_of_tumor_tissue_removed_gms=data.get('pm_wt_of_tumor_tissue_removed_gms') or None,
#                 pm_vol_of_tissue_specimen_removed_cms_sx=data.get('pm_vol_of_tissue_specimen_removed_cms_sx') or None,
#                 pm_other_details=data.get('pm_other_details') or None,
# 		Nodes_palpable=data.get('Nodes_palpable') or None,
#                 slnb_guided=data.get('slnb_guided') or None,
#                 nodes_fnac=data.get('nodes_fnac') or None,
#                 nodes_fnac_status=data.get('nodes_fnac_status') or None,
#                 nodes_excised=data.get('nodes_excised') or None,
#                 lymph_levels=data.get('lymph_levels') or None,
#                 sentinel_label=data.get('sentinel_label') or None,
#                 drain_insertion=data.get('drain_insertion') or None,
#                 specimen_mammo=data.get('specimen_mammo') or None,
#                 cosmetic_left=data.get('cosmetic_left') or None,
#                 cosmetic_right=data.get('cosmetic_right') or None,
#                 sample_sent_for_frozen_biopsy=data.get('sample_sent_for_frozen_biopsy') or None,
#                 nodes_excised_others=data.get('nodes_excised_others') or None,
#                 palpable_nodes_excised=data.get('palpable_nodes_excised') or None,
#                 palpable_nodes_positive=data.get('palpable_nodes_positive') or None,
#                 number_of_sentinel_nodes_excised=data.get('number_of_sentinel_nodes_excised') or None,
#                 number_of_sentinel_nodes_positive=data.get('number_of_sentinel_nodes_positive') or None,
#                 number_of_axillary_nodes_excised=data.get('number_of_axillary_nodes_excised') or None,
#                 number_of_positive_axillary_nodes=data.get('number_of_positive_axillary_nodes') or None,
#                 others_no_of_nodes_excised=data.get('others_no_of_nodes_excised') or None,
#                 others_no_of_nodes_positive=data.get('others_no_of_nodes_positive') or None,
# 		complication = data.get('complication') or None,
#                 date_complcation = data.get('date_complcation') or None,
#                 type_of_complications = data.get('type_of_complications') or None,
#                 post_surgery_complication_grade = data.get('post_surgery_complication_grade') or None,
#                 complication_category = data.get('complication_category') or None,
#                 treatment_type = data.get('treatment_type') or None,
#                 treatment_for_post_surgery_complication = data.get('treatment_for_post_surgery_complication') or None,
#                 re_excision_surgery = data.get('re_excision_surgery') or None,
#                 comments = data.get('comments') or None,
#            )
#             return JsonResponse({'message': 'Patient data saved successfully.'}, status=201)
#         except Exception as e:
#              return JsonResponse({'error': str(e)}, status=400)
#     return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

def surgery_bcs_view(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    if request.method == 'GET':
        # Get the latest surgery_bcs record (if any)
        surgery_instance = surgery_bcs.objects.filter(patient_id=patient).order_by("-pk").first()
        if not surgery_instance:
            return JsonResponse({"error": "No surgery record found"}, status=404)

        # Auto-build dict from all model fields
        data = {
            field.name: (
                getattr(surgery_instance, field.name, "") or ""
            ) if field.name != "surgery_date"
              else (surgery_instance.surgery_date.strftime('%Y-%m-%d') if surgery_instance.surgery_date else "")
            for field in surgery_bcs._meta.get_fields()
            if field.concrete and not field.many_to_many and not field.is_relation
        }

        return JsonResponse(data, safe=False)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Update or create one surgery_bcs record per patient
            obj, created = surgery_bcs.objects.update_or_create(
                patient_id=patient,
                defaults={key: (value or None) for key, value in data.items()}
            )

            if created:
                return JsonResponse(
                    {'message': f'Surgery record created successfully with ID {obj.pk}.'},
                    status=201
                )
            else:
                return JsonResponse(
                    {'message': f'Surgery record updated successfully (ID {obj.pk}).'},
                    status=200
                )

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return JsonResponse({'error': 'Invalid HTTP method'}, status=405)

from django.forms.models import model_to_dict
from django.core.exceptions import ObjectDoesNotExist
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
import json

from .models import Followup, PatientBasicInfo


def followup(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)

    # ---------- GET ----------
    if request.method == 'GET':
            followup = Followup.objects.filter(patient_id=patient).order_by("-pk").first()
            if not followup:
                return JsonResponse({"error": "No radiology record found"}, status=404)

        
            data = {field.name: getattr(followup, field.name, "") or "" 
                    for field in Followup._meta.get_fields() 
                    if field.concrete and not field.many_to_many and not field.is_relation}

            return JsonResponse(data, safe=False)

    # ---------- POST ----------
    elif request.method == 'POST':
        try:
            data = json.loads(request.body)
        
        # Get all valid fields for FollowUp (excluding PK + relations)
            obj, created = Followup.objects.update_or_create(
                patient_id=patient,
                defaults={key: (value or None) for key, value in data.items()}
            )

            if created:
                return JsonResponse(
                    {'message': f'Followup record created successfully with ID {obj.pk}.'},
                    status=201
                )
            else:
                return JsonResponse(
                    {'message': f'Followup record updated successfully (ID {obj.pk}).'},
                    status=200
                )

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)



import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from .models import PatientBasicInfo, Nast  

def nast_view(request, patient_id):
    patient = get_object_or_404(PatientBasicInfo, patient_id=patient_id)
    if request.method == 'GET':
        nast = Nast.objects.filter(patient_id=patient).order_by("-pk").first()
        if not nast:
            return JsonResponse({"error": "No Nast record found"}, status=404)

        # Convert model fields to dict safely
        data = {field.name: getattr(nast, field.name, "") or "" 
                for field in Nast._meta.get_fields() 
                if field.concrete and not field.many_to_many and not field.is_relation}

        return JsonResponse(data, safe=False)

    elif request.method == 'POST':
        try:
            data = json.loads(request.body)

            # Update or create a single radiology record for this patient
            obj, created = Nast.objects.update_or_create(
                patient_id=patient,
                defaults={key: (value or None) for key, value in data.items()}
            )

            if created:
                return JsonResponse(
                    {'message': f'Nast record created successfully with ID {obj.pk}.'},
                    status=201
                )
            else:
                return JsonResponse(
                    {'message': f'Nast record updated successfully (ID {obj.pk}).'},
                    status=200
                )

        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    else:
        return JsonResponse({"error": "Invalid request method"}, status=405)