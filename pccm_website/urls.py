from django.urls import path

from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("login", views.login_view, name="login"),
    path("register", views.register, name="register"),
    path("logout", views.logout_view, name="logout"),
    path("pccm_details", views.pccm_details_view, name="pccm_details"),
    path("search_result", views.search_patients, name="search_result"),
    path("total_visits", views.total_visits, name="total_visits"),
    

    #api
    path("visit_details/<int:patient_id>",views.visit_details,name="visit_details"),
    path("add_visit/<int:patient_id>", views.add_visit, name="add_visit"),
    path("p_id_search/<int:patient_id>",views.p_id_search,name="p_id_search"),
    path("file_search/<str:file_number>",views.file_search,name="file_search"),
    path('patient/<int:patient_id>', views.patient_info, name='patient_info'),
    path('clinical_exam/<int:patient_id>', views.clinical_exam, name='clinical_exam'),
    path('casesummary/<int:patient_id>', views.case_summary, name='casesummary'),
    path('flight-plan/<int:patient_id>', views.flight_plan, name='flight_plan'),
    path('update-patient-entry/', views.update_patient_entry_view, name='update_patient_entry'),
    path('update-form/id/<int:patient_id>/', views.update_patient_form_by_id, name='update_patient_form_by_id'),
    path('update-form/file/', views.update_patient_form_by_file, name='update_patient_form_by_file'),
    path('surgery_bcs/<int:patient_id>', views.surgery_bcs_view, name='surgery_bcs'),
    path('genetics/<int:patient_id>', views.genetics_view, name='genetics'),
    path('radiology/<int:patient_id>', views.radiology, name='radiology'),
    path("followup/<int:patient_id>", views.followup, name="followup"),
    path("nast/<int:patient_id>", views.nast_view, name='nast_view'),
]