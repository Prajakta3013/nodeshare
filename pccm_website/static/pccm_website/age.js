function calculateAge() {
    const dob = new Date(document.getElementById("id_date_of_birth").value);
    const today = new Date();
    if (!dob || isNaN(dob)) return;

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("id_age_years").value = years;
    document.getElementById("id_age_months").value = months;
    document.getElementById("id_age_days").value = days;
}

document.addEventListener("DOMContentLoaded", function () {
    const dobInput = document.getElementById("id_date_of_birth");
    if (dobInput) {
        dobInput.addEventListener("change", calculateAge);
    }
});


function autoUpdateFullName(firstFieldId, lastFieldId, fullFieldId) {
    const firstNameInput = document.getElementById(firstFieldId);
    const lastNameInput = document.getElementById(lastFieldId);
    const fullNameInput = document.getElementById(fullFieldId);

    function updateFullName() {
        const first = firstNameInput.value.trim();
        const last = lastNameInput.value.trim();
        fullNameInput.value = `${first} ${last}`.trim();
    }

    if (firstNameInput && lastNameInput && fullNameInput) {
        firstNameInput.addEventListener("input", updateFullName);
        lastNameInput.addEventListener("input", updateFullName);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    autoUpdateFullName("id_first_name", "id_last_name", "id_full_name");
});


function syncAddressFields(sourcePrefix, targetPrefix, fieldNames, checkboxId) {
    const checkbox = document.getElementById(checkboxId);

    function copyFields() {
        const shouldCopy = checkbox.checked;
        fieldNames.forEach(name => {
            const sourceField = document.getElementById(`id_${sourcePrefix}_${name}`);
            const targetField = document.getElementById(`id_${targetPrefix}_${name}`);
            if (sourceField && targetField) {
                targetField.value = shouldCopy ? sourceField.value : "";
                targetField.readOnly = shouldCopy;  // optional: lock field when copied
            }
        });
    }

    if (checkbox) {
        checkbox.addEventListener("change", copyFields);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    syncAddressFields(
        "permanent",  // source field prefix
        "current",    // target field prefix
        ["address", "city", "pincode", "state_ut"],  // shared field names
        "id_is_current_same_as_permanent"  // checkbox ID
    );
});