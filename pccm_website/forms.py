from django import forms
from .models import PatientBasicInfo, flightPlan
from django.core.exceptions import ValidationError

class PatientBasicInfoForm(forms.ModelForm):
    class Meta:
        model = PatientBasicInfo
        exclude = ['patient_id']
        widgets = {
            'date_of_birth': forms.DateInput(attrs={'type': 'date'}),
            'date_of_registration': forms.DateInput(attrs={'type': 'date'}),
            'age_years': forms.NumberInput(attrs={'readonly': 'readonly'}),
            'age_months': forms.NumberInput(attrs={'readonly': 'readonly'}),
            'age_days': forms.NumberInput(attrs={'readonly': 'readonly'}),
            'is_current_same_as_permanent': forms.CheckboxInput(),
            'gender': forms.RadioSelect(choices=PatientBasicInfo.GENDER_CHOICES),
        }

    def clean_mobile_number(self):
        number = self.cleaned_data.get("mobile_number")
        print("clean_mobile_number:", number)
        if number:
            if number < 1000000000 or number > 9999999999:
                raise forms.ValidationError("Mobile number must be exactly 10 digits.")
        return number
    
    def clean_email(self):
        email = self.cleaned_data.get("email")
        allowed_domains = ["gmail.com", "yahoo.com", "outlook.com","rediff.com"]
        
        if email:
            domain = email.split('@')[-1].lower()
            if domain not in allowed_domains:
                raise ValidationError(
                    f"Only emails from {', '.join(allowed_domains)} are allowed."
                )
        return email
    

    def clean_emergency_mobile_number(self):
        number = self.cleaned_data.get("emergency_mobile_number")
        print("clean_emergency_mobile_number:", number)
        if not number:  # Empty or None → just allow it
            return None

        if not number.isdigit():
            raise forms.ValidationError("Emergency mobile number must contain only digits.")

        if len(number) != 10:
            raise forms.ValidationError("Emergency mobile number must be exactly 10 digits.")

        return number


    def clean_emergency_landline_number(self):
        number = self.cleaned_data.get("emergency_landline_number")
        print("clean_emergency_landline_number:", number)

        if not number:  # Empty or None → just allow it
            return None

        if not number.isdigit():
            raise forms.ValidationError("Emergency landline must contain only digits.")

        if len(number) < 6 or len(number) > 12:
            raise forms.ValidationError("Emergency landline number must be between 6 and 12 digits.")

        return number



    def clean(self):
        cleaned_data=super().clean()
        id_proof = cleaned_data.get("id_proof")
        id_number = cleaned_data.get("id_number")

        if id_proof and not id_number:
            raise ValidationError("If ID proof is provided, ID number must also be filled.")
        

class FlightPlanForm(forms.ModelForm):
    uploaded_image = forms.ImageField(required=False, label="Upload Image (Optional)")
    print("uploaded_image",uploaded_image)

    class Meta:
        model = flightPlan
        fields = ['patient', 'shared_decision_making', 'notes_comments']

    def save(self, commit=True):
        instance = super().save(commit=False)
        uploaded_file = self.cleaned_data.get('uploaded_image')

        if uploaded_file:
            instance.image_data = uploaded_file.read()
            instance.image_content_type = uploaded_file.content_type
        else:
            instance.image_data = None
            instance.image_content_type = None

        if commit:
            instance.save() # Save the instance to the database
        return instance