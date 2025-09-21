function showContent(sectionName) {
  const contentMap = {
    "Case Summary":`
       <div class="summary-container">
        <form id="case_summary" onsubmit="case_summary(event)">
        <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
        <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
          <div class="form-box">
            <div class="header">
              <label>Breast with Tumor (Location of Lesion):</label>
              <label><input type="checkbox" name="lesion_location" id="lesion_location" value="left"> Left</label>
              <label><input type="checkbox" name="lesion_location" id="lesion_location" value="right"> Right</label>
            </div>
                  <div class="case-summary-header">
              <h2>Left/ Right Breast Surgery Case Summary:</h2>
              <button type="button" class="upload-btn">Upload Image</button>
            </div>

          <div class="form-section bordered">
            <label>Diagnosis:</label>
            <textarea name="diagnosis" id="biopsy_diagnosis"></textarea>

            <label>Chief Complaint/ Symptoms:</label>
            <textarea name="chief_complaint" id="chief_complaint_symptoms"></textarea>
          </div>


              <div class="section-title">
          Past Diagnostic Workup:
          <label><input type="radio" name="past_outside_diagnostic_workup_y_n" value="yes"> Yes</label>
          <label><input type="radio" name="past_outside_diagnostic_workup_y_n" value="no"> No</label>
        </div>
              <div class="workup-box">
                <label>Mammogram:<input type="text" id="podw_mammogram"></label>
                <label>USG:<input type="text" id="podw_usg"></label>
                <label>PET CT:<input type="text" id="podw_petct"></label>
                <label>MRI:<input type="text" id="podw_mri"></label>
                <label>CT Scan:<input type="text" id="podw_ctscan"></label>
                <label>FNAC:<input type="text" id="podw_fnac"></label>
                <label>Biopsy:<input type="text" id="podw_biopsy"></label>
                <label>Receptor Status:<input type="text" id="podw_receptor_status"></label>
                <label>Other:<input type="text" id="podw_other"></label>
                <label>Comments:<textarea id="podw_comments"></textarea></label>
              </div>

              <div class="section-title">Radiology Workup:</div>
              <div class="workup-box">
                <label>Mammogram:<input type="text" id="radiology_workup_mammogram"></label>
                <label>USG:<input type="text" id="radiology_workup_usg"></label>
                <label>CESM:<input type="text" id="radiology_workup_cesm"></label>
                <label>PET CT:<input type="text" id="radiology_workup_petct"></label>
                <label>MRI:<input type="text" id="radiology_workup_mri"></label>
                <label>CT Scan:<input type="text" id="radiology_workup_ctscan"></label>
                <label>Other:<input type="text" id="radiology_workup_other"></label>
                <label>Comments:<textarea id="radiology_workup_comments"></textarea></label>
              </div><br>
              <div class="highlight section-title"><h3>Clinical Staging on Radiology:</h3></div><br>
          <legend style="font-weight:bold; font-size:28px; text-align: center;">cT:</legend><br>
          <div class="two-col">
            <label><input type="radio" name="cT" value="TX"> TX</label>
            <label><input type="radio" name="cT" value="T0"> T0</label>
            <label><input type="radio" name="cT" value="Tis"> Tis</label>
            <label><input type="radio" name="cT" value="Tis_DCIS"> Tis (DCIS)</label>
            <label><input type="radio" name="cT" value="Tis_LCIS"> Tis (LCIS)</label>
            <label><input type="radio" name="cT" value="Tis_Paget"> Tis (Paget's)</label>
            <label><input type="radio" name="cT" value="T1"> T1</label>
            <label><input type="radio" name="cT" value="T1mi"> T1mi</label>
            <label><input type="radio" name="cT" value="T1a"> T1a</label>
            <label><input type="radio" name="cT" value="T1b"> T1b</label>
            <label><input type="radio" name="cT" value="T1c"> T1c</label>
            <label><input type="radio" name="cT" value="T2"> T2</label>
            <label><input type="radio" name="cT" value="T3"> T3</label>
            <label><input type="radio" name="cT" value="T4"> T4</label>
            <label><input type="radio" name="cT" value="T4a"> T4a</label>
            <label><input type="radio" name="cT" value="T4b"> T4b</label>
            <label><input type="radio" name="cT" value="T4c"> T4c</label>
            <label><input type="radio" name="cT" value="T4d"> T4d</label>
            <label><input type="radio" name="cT" value="data_not_available"> Data not available</label>
            <label><input type="radio" name="cT" value="not_applicable"> Not applicable</label>
          </div>
        <br>
          <legend style="font-weight:bold; font-size:28px; text-align: center;">cN:</legend><br>
          <div class="two-col">
            <label><input type="radio" name="cN" value="NX"> NX</label>
            <label><input type="radio" name="cN" value="N0"> N0</label>
            <label><input type="radio" name="cN" value="N1"> N1</label>
            <label><input type="radio" name="cN" value="N2"> N2</label>
            <label><input type="radio" name="cN" value="N2a"> N2a</label>
            <label><input type="radio" name="cN" value="N2b"> N2b</label>
            <label><input type="radio" name="cN" value="N3"> N3</label>
            <label><input type="radio" name="cN" value="N3a"> N3a</label>
            <label><input type="radio" name="cN" value="N3b"> N3b</label>
            <label><input type="radio" name="cN" value="N3c"> N3c</label>
            <label><input type="radio" name="cN" value="data_not_available"> Data not available</label>
            <label><input type="radio" name="cN" value="not_applicable"> Not applicable</label>
          </div>
        <br>
              <div class="two-col">
                <div><label>FNAC Date: <input type="date" id="fnac_date"></label></div>
                <div><label>FNAC Impression: <input type="text" id="fnac_impression"></label></div>
              </div>

              <div class="two-col">
                <div><label>Biopsy Date: <input type="date" id="biopsy_date"></label></div>
                <div><label>Biopsy Impression: <input type="text" id="biopsy_impression"></label></div>
              </div>
              <div class="section-title">Receptor Status</div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Biomarkers</th>
              <th>Status</th>
              <th>Percent/ Score/ Ratio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>ER</td>
              <td><input type="text" id="er_status"></td>
              <td><input type="text" id="er_percent"></td>
            </tr>
            <tr>
              <td>PR</td>
              <td><input type="text" id="pr_status"></td>
              <td><input type="text" id="pr_percent"></td>
            </tr>
            <tr>
              <td>HER2</td>
              <td><input type="text" id="her2_status"></td>
              <td><input type="text" id="her2_percent"></td>
            </tr>
            <tr>
              <td>HER2-FISH</td>
              <td><input type="text" id="fish_status"></td>
              <td><input type="text" id="fish_percent"></td>
            </tr>
            <tr>
              <td>Ki-67</td>
              <td><input type="text" id="ki67_status"></td>
              <td><input type="text" id="ki67_percent"></td>
            </tr>
          </tbody>
        </table>
        <label>Comments:<textarea id="receptor_comments"></textarea></label>
      </div>

<div class="inline-options"><h3>NAST: </h3>
        <label><input type="radio" name="nast_yes_no" value="yes"> Yes</label>
        <label><input type="radio" name="nast_yes_no" value="no"> No</label>
      </div>
      <div class="nast-box">
        <label>Type of NAST:
          <select name="type_of_nast" id="type_of_nast">
            <option value="NACT">NACT</option>
            <option value="NAHT">NAHT</option>
            <option value="NACT+NAHT">NACT+NAHT</option>
          </select>
        </label>

        <div class="two-col">
          <label>NACT Start Date:<input type="date" id="nact_start"></label>
          <label>Regimen:<input type="text" id="nact_regimen"></label>
        </div>

        <div class="two-col">
          <label>NACT End Date:<input type="date" id="nact_end"></label>
          <label>Frequency:<input type="text" id="nact_frequency"></label>
        </div>

        <div class="two-col">
          <label>NAHT Start Date:<input type="date" id="naht_start"></label>
          <label>Regimen:<input type="text" id="naht_regimen"></label>
        </div>

        <div class="two-col">
          <label>NAHT End Date:<input type="date" id="naht_end"></label>
          <label>Frequency:<input type="text" id="naht_frequency"></label>
        </div>

        <label>Comments:<textarea id="nast_comments"></textarea></label>
      <div class="form-section bordered">
</div>
        <h2>MID-NAST</h2>
    <div class="form-row">
    <label>Mid-NAST Workup:</label>
    <div class="inline-options">
      <label><input type="radio" name="mid_nast_workup_y_n" value="yes"> Yes</label>
      <label><input type="radio" name="mid_nast_workup_y_n" value="no"> No</label>
    </div>
  </div>

<div class="form-row">
    <label>Modality:</label>
    <div class="inline-options">
      <label><input type="checkbox" name="mid_nast_modality" value="mammogram"> Mammogram</label>
      <label><input type="checkbox" name="mid_nast_modality" value="cesm"> CESM</label>
      <label><input type="checkbox" name="mid_nast_modality" value="usg"> USG</label>
    </div>
  </div>
  <!-- Mammogram Section -->
<div class="modality-section">
  <h3>Mammogram Findings</h3>
  <label>Date:</label><input type="date" id="mid_nast_mammogram_date"><br>

  <label>Focality:</label>
  <label><input type="radio" name="mid_nast_mammogram_focality" value="unifocal"> Unifocal</label>
  <label><input type="radio" name="mid_nast_mammogram_focality" value="multifocal"> Multifocal</label>
  <label><input type="radio" name="mid_nast_mammogram_focality" value="data_not_available"> Data not available</label>
  <label><input type="radio" name="mid_nast_mammogram_focality" value="not_applicable"> Not applicable</label><br>

  <label>Size:</label><input type="text" id="mid_nast_mammogram_size"><br>
  <label>Nodes:</label><input type="text" id="mid_nast_mammogram_nodes"><br>
  <label>Contralateral Side Findings:</label><input type="text" id="mid_nast_mammogram_contralateral_side_findings"><br>

  <div><label>Clipping:</label>
  <label><input type="radio" name="mid_nast_mammogram_clipping" value="yes"> Yes</label>
  <label><input type="radio" name="mid_nast_mammogram_clipping" value="no"> No</label></div><br>

  <div>
  <label>Quadrant Location:</label><br>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="UCQ"> UCQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="UIQ"> UIQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="LOQ"> LOQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="LIQ"> LIQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="CQ"> CQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="UQ"> UQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="LQ"> LQ</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="data_not_available"> Data not available</label>
  <label><input type="checkbox" name="mid_nast_mammogram_quadrant_location" value="not_applicable"> Not applicable</label></div><br>
<div>
  <label for="post_mammo_clock">Clock Position:</label>
  <input type="text" name="mid_nast_mammo_clock" id="mid_nast_mammogram_clock_position" list="clock_positions">
</div>

<!-- CESM Section -->
<div id="post_cesm_section" class="modality-section">
  <h3>CESM Findings</h3>
  <label>Date:</label><input type="date" id="mid_nast_cesm_date"><br>

  <label>Focality:</label>
  <label><input type="radio" name="mid_nast_cesm_focality" value="unifocal"> Unifocal</label>
  <label><input type="radio" name="mid_nast_cesm_focality" value="multifocal"> Multifocal</label>
  <label><input type="radio" name="mid_nast_cesm_focality" value="data_not_available"> Data not available</label>
  <label><input type="radio" name="mid_nast_cesm_focality" value="not_applicable"> Not applicable</label><br>

  <label>Size:</label><input type="text"  id="mid_nast_cesm_size"><br>
  <label>Nodes:</label><input type="text" id="mid_nast_cesm_nodes"><br>
  <label>Contralateral Side Findings:</label><input type="text" id="mid_nast_cesm_contralateral_side_findings"><br>

  <label>Clipping:</label>
  <label><input type="radio" name="mid_nast_cesm_clipping" value="yes"> Yes</label>
  <label><input type="radio" name="mid_nast_cesm_clipping" value="no"> No</label><br>

  <label>Quadrant Location:</label><br>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="UCQ"> UCQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="UIQ"> UIQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="LOQ"> LOQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="LIQ"> LIQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="CQ"> CQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="UQ"> UQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="LQ"> LQ</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="data_not_available"> Data not available</label>
  <label><input type="checkbox" name="mid_nast_cesm_quadrant_location" value="not_applicable"> Not applicable</label><br>

  <label for="post_cesm_clock">Clock Position:</label>
  <input type="text" name="mid_nast_cesm_clock_position" id="mid_nast_cesm_clock_position" list="clock_positions">
</div>

<label>Extent of Irregularity:</label><input type="text" id="mid_nast_extent_of_irregularity"><br>

<div class="inline-options">
  <h3>DCIS:</h3>
  <label><input type="radio" name="mid_nast_dcis" value="yes"> Yes</label>
  <label><input type="radio" name="mid_nast_dcis" value="no"> No</label>
</div>

<div id="post_dcis_extent_field">
  <label>Extent:</label><input type="text" id="mid_nast_dcis_extent">
</div>

<label>Comments:</label>
<textarea name="post_comments" id="mid_nast_workup_comments"></textarea>
</div><br>

<div class="form-section bordered">
        <h2>POST-NAST</h2>
    <div class="form-row">
    <label>Mid-NAST Workup:</label>
    <div class="inline-options">
      <label><input type="radio" name="post_nast_workup_y_n" value="yes"> Yes</label>
      <label><input type="radio" name="post_nast_workup_y_n" value="no"> No</label>
    </div>
  </div>

<div class="form-row">
    <label>Modality:</label>
    <div class="inline-options">
      <label><input type="checkbox" name="post_nast_modality" value="mammogram"> Mammogram</label>
      <label><input type="checkbox" name="post_nast_modality" value="cesm"> CESM</label>
      <label><input type="checkbox" name="post_nast_modality" value="usg"> USG</label>
    </div>
  </div>
  <!-- Mammogram Section -->
<div class="modality-section">
  <h3>Mammogram Findings</h3>
  <label>Date:</label><input type="date" id="post_nast_mammogram_date"><br>

  <label>Focality:</label>
  <label><input type="radio" name="post_nast_mammogram_focality" value="unifocal"> Unifocal</label>
  <label><input type="radio" name="post_nast_mammogram_focality" value="multifocal"> Multifocal</label>
  <label><input type="radio" name="post_nast_mammogram_focality" value="data_not_available"> Data not available</label>
  <label><input type="radio" name="post_nast_mammogram_focality" value="not_applicable"> Not applicable</label><br>

  <label>Size:</label><input type="text" id="post_nast_mammogram_size"><br>
  <label>Nodes:</label><input type="text" id="post_nast_mammogram_nodes"><br>
  <label>Contralateral Side Findings:</label><input type="text" id="post_nast_mammogram_contralateral_side_findings"><br>

  <div><label>Clipping:</label>
  <label><input type="radio" name="post_nast_mammogram_clipping" value="yes"> Yes</label>
  <label><input type="radio" name="post_nast_mammogram_clipping" value="no"> No</label></div><br>

  <div>
  <label>Quadrant Location:</label><br>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="UCQ"> UCQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="UIQ"> UIQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="LOQ"> LOQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="LIQ"> LIQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="CQ"> CQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="UQ"> UQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="LQ"> LQ</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="data_not_available"> Data not available</label>
  <label><input type="checkbox" name="post_nast_mammogram_quadrant_location" value="not_applicable"> Not applicable</label></div><br>
<div>
  <label for="post_mammo_clock">Clock Position:</label>
  <input type="text" name="post_nast_mammo_clock" id="post_nast_mammogram_clock_position" list="clock_positions">
</div>
<!-- CESM Section -->
<div id="post_cesm_section" class="modality-section">
  <h3>CESM Findings</h3>
  <label>Date:</label><input type="date" id="post_nast_cesm_date"><br>

  <label>Focality:</label>
  <label><input type="radio" name="post_nast_cesm_focality" value="unifocal"> Unifocal</label>
  <label><input type="radio" name="post_nast_cesm_focality" value="multifocal"> Multifocal</label>
  <label><input type="radio" name="post_nast_cesm_focality" value="data_not_available"> Data not available</label>
  <label><input type="radio" name="post_nast_cesm_focality" value="not_applicable"> Not applicable</label><br>

  <label>Size:</label><input type="text"  id="post_nast_cesm_size"><br>
  <label>Nodes:</label><input type="text" id="post_nast_cesm_nodes"><br>
  <label>Contralateral Side Findings:</label><input type="text" id="post_nast_cesm_contralateral_side_findings"><br>

  <label>Clipping:</label>
  <label><input type="radio" name="post_nast_cesm_clipping" value="yes"> Yes</label>
  <label><input type="radio" name="post_nast_cesm_clipping" value="no"> No</label><br>

  <label>Quadrant Location:</label><br>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="UCQ"> UCQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="UIQ"> UIQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="LOQ"> LOQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="LIQ"> LIQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="CQ"> CQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="UQ"> UQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="LQ"> LQ</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="data_not_available"> Data not available</label>
  <label><input type="checkbox" name="post_nast_cesm_quadrant_location" value="not_applicable"> Not applicable</label><br>

  <label for="post_cesm_clock">Clock Position:</label>
  <input type="text" name="post_nast_cesm_clock_position" id="post_nast_cesm_clock_position" list="clock_positions">
</div>

<label>Extent of Irregularity:</label><input type="text" id="post_nast_extent_of_irregularity"><br>

<div class="inline-options">
  <h3>DCIS:</h3>
  <label><input type="radio" name="post_nast_dcis" value="yes"> Yes</label>
  <label><input type="radio" name="post_nast_dcis" value="no"> No</label>
</div>

<div id="post_dcis_extent_field">
  <label>Extent:</label><input type="text" id="post_nast_dcis_extent">
</div>

<label>Comments:</label>
<textarea name="post_comments" id="post_nast_workup_comments"></textarea>
</div><br>
<div class="form-section bordered">
<div class="section-title">Clinical Tumor Response & Supportive Services</div>
  <!-- Clinical Tumor Response -->
  <label class="subheading">Clinical Tumor Response:</label>
  <div class="radio-grid">
    <label><input type="radio" name="clinical_response" value="complete"> Complete Response</label>
    <label><input type="radio" name="clinical_response" value="partial"> Partial Response</label>
    <label><input type="radio" name="clinical_response" value="stable"> Stable Disease</label>
    <label><input type="radio" name="clinical_response" value="progressive"> Progressive Disease</label>
    <label><input type="radio" name="clinical_response" value="data_not_available"> Data not available</label>
    <label><input type="radio" name="clinical_response" value="not_applicable"> Not applicable</label>
  </div><br>

  <!-- Onco-psychology -->
  <div class="inline-options"><label class="subheading">Onco-psychology counselling done:</label>
  <label><input type="radio" name="onco_counselling" value="yes"> Yes</label>
  <label><input type="radio" name="onco_counselling" value="no"> No</label></div><br>
  <label>Comments:</label>
  <textarea name="onco_comments" id="onco_psych_comments"></textarea>

  <!-- Nutrition -->
  <div class="inline-options"><label class="subheading">Nutrition counselling done:</label>
  <label><input type="radio" name="nutrition_counselling" value="yes"> Yes</label>
  <label><input type="radio" name="nutrition_counselling" value="no"> No</label></div><br>
  <label>Comments:</label>
  <textarea id="nutrition_comments"></textarea>

  <!-- Genetics -->
  <div class="inline-options"><label class="subheading">Pre-test Genetic counselling done:</label>
  <label><input type="radio" name="pretest_counselling" value="yes"> Yes</label>
  <label><input type="radio" name="pretest_counselling" value="no"> No</label></div><br>

  <div class="inline-options"><label class="subheading">Genetic test done:</label>
  <label><input type="radio" name="genetic_test" value="yes"> Yes</label>
  <label><input type="radio" name="genetic_test" value="no"> No</label></div><br>

  <label>Date:</label>
  <input type="date" id="genetic_test_date"><br>

  <label>Impression:</label>
  <input type="text" id="genetic_test_impression"><br>

  <div class="inline-options"><label class="subheading">Post-test Genetic counselling done:</label>
  <label><input type="radio" name="posttest_counselling" value="yes"> Yes</label>
  <label><input type="radio" name="posttest_counselling" value="no"> No</label></div><br>

  <label>Comments:</label>
  <textarea id="genetics_comments"></textarea>
</div>

<div class="form-section bordered"><label>Shared Decison Making:</label><textarea id="shared_decision_making" placeholder="Enter details here..."></textarea></div><br>

<div class="form-section bordered">
  <div><h2>SURGERY DETAILS</h2></div>

  <legend>Surgery Note:</legend>
  <textarea name="surgery_note" id="surgery_notes" placeholder="Enter details here..."></textarea><br>

  <label>Date of Surgery:</label>
  <input type="date" name="date_of_surgery" id="surgery_date"><br>

  <label class="subheading">Location of Lesion Category:</label>
  <div class="radio-grid" id="lesion-location-category">
    <label><input type="radio" id="lesion-location_category" name="location_of_lesion_category" value="unilateral"> Unilateral</label>
    <label><input type="radio" id="lesion-location_category" name="location_of_lesion_category" value="partial"> Bilateral</label>
    <label><input type="radio" id="lesion-location_category" name="location_of_lesion_category" value="data_not_available"> Data Not Available</label>
    <label><input type="radio" id="lesion-location_category" name="location_of_lesion_category" value="not_applicable">Not Applicable</label>
  </div><br>

  <div class="inline-options">
    <label>Lesion Location:</label><br>
    <label><input type="checkbox" id="lesion_quadrant_location"  name="breast_with_tumor_location_of_lesion" value="left">Left</label>
    <label><input type="checkbox" id="lesion_quadrant_location"  name="breast_with_tumor_location_of_lesion" value="right">Right</label>
    <label><input type="checkbox" id="lesion_quadrant_location"  name="breast_with_tumor_location_of_lesion" value="data_not_available">Data Not Available</label>
    <label><input type="checkbox" id="lesion_quadrant_location"  name="breast_with_tumor_location_of_lesion" value="not_applicable">Not Applicable</label>
  </div><br><br>

  <div class="inline-options">
    <label>Type of Surgery:</label>
    <label><input type="checkbox" id="type_of_surgery" name="type_of_surgery" value="mastectomy">Mastectomy</label>
    <label><input type="checkbox" id="type_of_surgery" name="type_of_surgery" value="total_reconstruction">Total Reconstruction</label>
    <label><input type="checkbox" id="type_of_surgery" name="type_of_surgery" value="bcs">BCS</label>
    <label><input type="checkbox" id="type_of_surgery" name="type_of_surgery" value="prophylactic_contralateral_mastectomy">Prophylactic Contralateral Mastectomy</label>
  </div><br>

  <!-- Surgery Classification Section -->
  <div id="surgery-classification-section">
    <label class="subheading"><h2>Surgery Classification:</h2></label><br>

    <!-- Static Checkbox Options (Previously for Bilateral) -->
    <div id="surgery-classification-checkbox">
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="mastectomy">Mastectomy</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="mastectomy_impact">Mastectomy + Impact Based Reconstruction</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="mastectomy_autologous">Mastectomy + Autologous (Flap Based) Reconstruction</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="mastectomy_implant_flap">Mastectomy + Implant + Flap Based Reconstruction</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="simple_lumpectomy">Conventional - Simple Lumpectomy</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="oncoplastic_level_1">Oncoplastic - Level 1 Volume Displacement</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="oncoplastic_level_2">Oncoplastic - Level 2 Volume Displacement</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="oncoplastic_level_3">Oncoplastic - Level 3 Volume Replacement</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="data_not_available">Data Not Available</label>
      <label><input type="checkbox" id="surgery_classification" name="surgery_classification" value="not_applicable">Not Applicable</label>
    </div>
  </div><br>

  <label><h3>Nodes Excised:</h3></label>
  <div class="checkbox-grid">
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Palpable Node"> Palpable Node</label>
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Sentinel Node"> Sentinel Node</label>
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Axillary Node"> Axillary Node</label>
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Others"> Others</label>
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Data not available"> Data not available</label>
    <label><input type="checkbox" id="excised_nodes" name="nodes_excised_surgery" value="Not applicable"> Not applicable</label>
  </div><br>

  <div>
    <label for="othersText">If "Others" then Please specify:</label>
    <input type="text" id="othersText" name="othersText">
  </div><br>

  <div>
    <legend>Hospital:</legend>
    <textarea name="hospital" id="hospital" placeholder="Enter hospital name..."></textarea>
  </div>

  <label>Comments:</label>
  <textarea id="surgery_comments" name="surgery_details_comments"></textarea>
</div>
<div><h2>SURGERY HISTOPATHOLOGY</h2></div>
<!-- Tumor Size -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Tumor Size:</h3></legend>
  <input type="text" id="surgery_block_report_tumor_size" name="surgery_block_report_tumor_size" style="width: 120px;">
</div>

<!-- Tumor Focality -->
<div class="inline-options">
  <label><h3>Tumor Focality:</h3></label><br>
  <label><input type="radio" name="focality_on_path" value="unifocal">Unifocal</label>
  <label><input type="radio" name="focality_on_path" value="multifocal">Multifocal</label>
  <label><input type="radio" name="focality_on_path" value="data_not_available">Data Not Available</label>
  <label><input type="radio" name="focality_on_path" value="not_applicable">Not Applicable</label>
</div>

<!-- Margin Status -->
<div class="inline-options">
  <label><h3>Margin Status:</h3></label><br>
  <label><input type="radio" name="margin_positivity_frozen" value="positive">Positive</label>
  <label><input type="radio" name="margin_positivity_frozen" value="negative">Negative</label>
  <label><input type="radio" name="margin_positivity_frozen" value="data_not_available">Data Not Available</label>
  <label><input type="radio" name="margin_positivity_frozen" value="not_applicable">Not Applicable</label>
</div><br>

<!-- Histology Type -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Tumor Histology Type:</h3></legend>
  <input type="text" id="surgery_diagnosis" name="surgery_diagnosis" style="width: 350px;">
</div>

<!-- Histology Grade -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Tumor Histology Grade:</h3></legend>
  <input type="text" id="surgery_block_report_grade" name="surgery_block_report_grade" style="width: 350px;">
</div>

<!-- LVI -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Lymphovascular Invasion:</h3></legend>
  <input type="text" id="sx_block_report_lvi_percent_or_comments" name="sx_block_report_lvi_percent_or_comments" style="width: 350px;">
</div>

<!-- Perineural Invasion -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Perineural Invasion:</h3></legend>
  <input type="text" id="surgery_block_report_perineural_invasion" name="surgery_block_report_perineural_invasion" style="width: 350px;">
</div>

<!-- ENE -->
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Extra-Nodal Extension (ENE):</h3></legend>
  <input type="text" id="extra_nodal_extension" name="extra_nodal_extension" style="width: 350px;">
</div>

<div><h2>Pathological Staging</h2></div>
  <label class="subheading"><h3>pT:</h3></label>
  <div class="radio-grid">
    <label><input type="radio" name="pt" value="tx">TX </label>
    <label><input type="radio" name="pt" value="t0">T0</label>
    <label><input type="radio" name="pt" value="tis">Tis </label>
    <label><input type="radio" name="pt" value="tis(dcis)">Tis(DCIS)</label>
    <label><input type="radio" name="pt" value="tis(lcis)">Tis (LCIS)</label>
    <label><input type="radio" name="pt" value="tis(paget's)">Tis (Paget's)</label>
    <label><input type="radio" name="pt" value="t1">T1 </label>
    <label><input type="radio" name="pt" value="t1mi">T1mi </label>
    <label><input type="radio" name="pt" value="t1a">T1a </label>
    <label><input type="radio" name="pt" value="t1b">T1b </label>
    <label><input type="radio" name="pt" value="t1c">T1c </label>
    <label><input type="radio" name="pt" value="t2">T2 </label>
    <label><input type="radio" name="pt" value="t3">T3 </label>
    <label><input type="radio" name="pt" value="t4">T4 </label>
    <label><input type="radio" name="pt" value="t4a">T4a</label>
    <label><input type="radio" name="pt" value="t4b">T4b</label>
    <label><input type="radio" name="pt" value="t4c">T4c</label>
    <label><input type="radio" name="pt" value="t4d">T4d</label>
    <label><input type="radio" name="pt" value="data_not_available"> Data not available</label>
    <label><input type="radio" name="pt" value="not_applicable"> Not applicable</label>
  </div><br>


<label class="subheading"><h3>pN:</h3></label>
  <div class="radio-grid">
    <label><input type="radio" name="pn" value="nx">NX</label>
    <label><input type="radio" name="pn" value="n0">N0</label>
    <label><input type="radio" name="pn" value="n0(i-)">N0(i-)</label>
    <label><input type="radio" name="pn" value="n0(i+)">N0(i+)</label>
    <label><input type="radio" name="pn" value="n0(mol-)">N0(mol-)</label>
    <label><input type="radio" name="pn" value="n0(mol+)">N0(mol+)</label>
    <label><input type="radio" name="pn" value="n1">N1</label>
    <label><input type="radio" name="pn" value="n1mi">N1mi</label>
    <label><input type="radio" name="pn" value="n1a">N1a</label>
    <label><input type="radio" name="pn" value="n1b">N1b</label>
    <label><input type="radio" name="pn" value="n1c">N1c</label>
    <label><input type="radio" name="pn" value="n2">N2</label>
    <label><input type="radio" name="pn" value="n2a">N2a</label>
    <label><input type="radio" name="pn" value="n2b">N2b</label>
    <label><input type="radio" name="pn" value="n3">N3</label>
    <label><input type="radio" name="pn" value="n3a">N3a</label>
    <label><input type="radio" name="pn" value="n3b">N3b</label>
    <label><input type="radio" name="pn" value="n3c">N3c</label>
    <label><input type="radio" name="pn" value="data_not_available"> Data not available</label>
    <label><input type="radio" name="pn" value="not_applicable"> Not applicable</label>
  </div><br>


<label class="subheading"><h3>pM:</h3></label>
  <div class="radio-grid">
    <label><input type="radio" name="pm" value="mx">MX</label>
    <label><input type="radio" name="pm" value="m0">M0</label>
    <label><input type="radio" name="pm" value="m0(i+)">M0(i+)</label>
    <label><input type="radio" name="pm" value="m1">M1</label>
    <label><input type="radio" name="pm" value="data_not_available"> Data not available</label>
    <label><input type="radio" name="pm" value="not_applicable"> Not applicable</label>
  </div><br>


<label class="subheading"><h3>Pathological Tumor Response:</h3></label>
<div class="radio-grid">
  <label><input type="radio" name="pathological_tumor_response" value="pcr">pCR (Pathological Complete Response)</label>
  <label><input type="radio" name="pathological_tumor_response" value="residual_disease">Residual Disease</label>
  <label><input type="radio" name="pathological_tumor_response" value="data_not_available">Data not available</label>
  <label><input type="radio" name="pathological_tumor_response" value="not_applicable">Not applicable</label>
</div><br>

<h2>Nodes Status</h2>
<table>
  <thead>
    <tr>
      <th>Nodes Excised</th>
      <th>No. of nodes excised</th>
      <th>No. of nodes positive</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><label><input type="checkbox" name="nodes_excised_sx_histopath" value="palpable">Palpable nodes</label></td>
      <td><input type="number" id="palpable_no_of_nodes_removed" min="0"></td>
      <td><input type="number" id="palpable_no_of_nodes_positive" min="0"></td>
    </tr>
    <tr>
      <td><label><input type="checkbox" name="nodes_excised_sx_histopath" value="sentinel">Sentinel nodes</label></td>
      <td><input type="number" id="surgery_block_report_sentinel_node_number_removed" min="0"></td>
      <td><input type="number" id="surgery_block_report_sentinel_node_number_positive" min="0"></td>
    </tr>
    <tr>
      <td><label><input type="checkbox" name="nodes_excised_sx_histopath" value="axillary">Axillary nodes</label></td>
      <td><input type="number" id="surgery_block_report_axillary_node_number_removed" min="0"></td>
      <td><input type="number" id="surgery_block_report_axillary_node_number_positive" min="0"></td>
    </tr>
    <tr>
      <td><label><input type="checkbox" name="nodes_excised_sx_histopath" value="others">Others*</label></td>
      <td><input type="number" id="other_no_of_nodes_removed" min="0"></td>
      <td><input type="number" id="other_no_of_nodes_positive" min="0"></td>
    </tr>
  </tbody>
</table><br>

<label><h3>Comments:</h3></label>
<textarea id="surgery_histopath_comments" maxlength="1000"></textarea>
<div><h2>COMPLICATIONS</h2>
  <div class="inline-options"><legend><h3>Post-Up Complications:</h3></legend>
  <label><input type="radio" name="complications" value="yes"> Yes</label>
  <label><input type="radio" name="complications" value="no"> No</label></div><br>
  <div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Date of Complications Reported:</h3></legend>
  <input type="date" id="date_complication" style="width: 350px;">
</div>

<label><h2>Type of Post Surgery Complications:</h2></label>
<div class="checkbox-grid">
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="seroma">Seroma </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="minor_wound">Minor wound dehiscence </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="flap_necrosis">Flap Necrosis </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="haematoma">Haematoma </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="surgical_site_infection">Surgical Site Infection </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="delayed_wound_healing">Delayed Wound Healing </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="lymphoedema">Lymphoedema </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="nausea">Nausea </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="fever">Fever </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="pain">Pain </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="single_organ_dysfunction">Single Organ Dysfunction </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="multi_organ_dysfunction">Multi Organ Dysfunction </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="Others" id="othersCheckbox"> Others</label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="no_complications">No Complications </label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="Data not available"> Data not available</label>
        <label><input type="checkbox" name="type_of_post_surgery_complication" value="Not applicable"> Not applicable</label>
      </div><br>

<label><h2>Post Surgery Complication Grade:</h2></label>
<div class="complication-container">
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade1">GRADE I - Any deviation from the normal postoperative course without the need for pharmacological treatment or surgical, endoscopic, and radiological interventions. This grade also includes wound infections opened at the bedside. ALLOWED THERAPIES INCLUDE: MEDICATIONS to reduce symptoms (such as nausea, fever, pain); ELECTROLYTES; PHYSIOTHERAPY.</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade2">GRADE II - Requiring pharmacological treatment with drugs other than such allowed for Grade I complications. Blood transfusions and total parenteral nutrition (TPN) are also included. TREATMENT CAN INCLUDE: BLOOD TRANSFUSIONS; IV IRON; TPN; ANTIBIOTICS.</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade3a">GRADE IIIa - Requiring surgical, endoscopic or radiological intervention. [Intervention not under general anesthesia]</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade3b">GRADE IIIb - Requiring surgical, endoscopic or radiological intervention. [Intervention under general anesthesia]</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade4a">GRADE IVa - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Single organ dysfunction (including dialysis)]</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade4b">GRADE IVb - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Multi organ dysfunction]</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="grade5">GRADE V - Death of a patient</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="Data not available"> Data not available</label>
        <label><input type="checkbox" name="post_surgery_complication_grade" value="Not applicable"> Not applicable</label>
      </div><br>


<div>
  <label for="treatment_for_post_surgery_complication"><h3>Treatment:</h3></label>
  <input type="text" id="treatment_for_post_surgery_complication" name="treatment_for_post_surgery_complication">
</div>

<div>
  <label for="complications_comments"><h3>Comments:</h3></label>
  <input type="text" id="complications_comments" name="complications_comments">
</div>

</div>  <!-- EXTRA DIV-->

<div class="form-section bordered"><!--IMMEDIATE FOLLOW UP-->
  <h2>IMMEDIATE FOLLOW UP</h2>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Last Follow-up Visit Date:</h3></legend>
  <input type="date" style="width: 350px;" id="last_immediate_fup_date" name="last_date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Next Follow-up Date:</h3></legend>
  <input type="date" style="width: 350px;" id="next_immediate_fup_visit_date" name="next_date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Reason of Visit:</h3></legend>
  <input type="text" style="width: 350px;" id="reason_complaint" name="vist_reason">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Advice:</h3></legend>
  <input type="text" style="width: 350px;" id="clinician_advice" name="Advice">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Comments:</h3></legend>
  <input type="text" style="width: 350px;" id="immediate_fup_comments" name="comment">
</div>
<h2>Radiation Therapy</h2>
   <div class="inline-options">
  <label><h3>Radiation Therapy:</h3></label>
    <label><input type="radio" id="radiation_therapy" name="radiation_received" value="Yes"> Yes</label>
    <label><input type="radio" id="radiation_therapy" name="radiation_received" value="No"> No</label>
  </div>

<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Radiation Start Date:</h3></legend>
  <input type="date" style="width: 350px;" id="radiation_start_date" name="radiation-start-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Radiation End Date:</h3></legend>
  <input type="date" style="width: 350px;" id="radiation_finish_date" name="radiation-end-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Name of Hospital:</h3></legend>
  <input type="text" style="width: 350px;" id="name_of_hospital" name="hospital-name">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Radiation Type:</h3></legend>
  <input type="text" style="width: 350px;" id="radiation_type" name="radiation-typr">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Radiation Technique:</h3></legend>
  <input type="text" style="width: 350px;" id="rt_technique_3dcrt_fifimrt_rapidarc" name="radiation-technique">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Dose Fractionation Protocol:</h3></legend>
  <input type="text" style="width: 350px;" id="dose_fractionation_protocol_conventional_moderate" name="dose-fractionation-protocol">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Boost Planning Technique:</h3></legend>
  <input type="text" style="width: 350px;" id="boost_planning_technique_electron_3dcrt_rapidarc" name="boost-planning-technique">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Radiation Toxicity / Skin Reaction:</h3></legend>
  <input type="text" style="width: 350px;" id="radiation_toxicity" name="radiation-toxicity">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>Comments:</h3></legend>
  <input type="text" style="width: 350px;" id="radiation_comments" name="ifu-comments">
</div>
<h2>AST (Adjuvant Systemic Therapy)</h2>
   <div class="inline-options">
  <label><h3>AST Given:</h3></label>
    <label><input type="radio" name="ast_given" id="given_ast" value="Yes"> Yes</label>
    <label><input type="radio" name="ast_given" id="given_ast" value="No"> No</label>
  </div>

<div style="display: flex; align-items: center; gap: 10px;">
<label for="type_of_ast" style="margin: 0;">Type of AST:</label>
  <select id="type_of_ast" name="type_of_ast">
    <option value="ACT">ACT</option>
    <option value="AHT">AHT</option>
    <option value="ACT+AHT">ACT + AHT</option>
  </select>
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>ACT Start Date:</h3></legend>
  <input type="date" style="width: 350px;" id="act_start_date" name="act-start-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>ACT End Date:</h3></legend>
  <input type="date" style="width: 350px;" id="act_end_date" name="act-end-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>ACT Regimen:</h3></legend>
  <input type="text" style="width: 350px;" id="act_regimen" name="act-regimen">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>ACT Frequency:</h3></legend>
  <input type="text" style="width: 350px;" id="act_frequency" name="act-frequency">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>AHT Start Date:</h3></legend>
  <input type="date" style="width: 350px;" id="aht_start_date" name="aht-start-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>AHT End Date:</h3></legend>
  <input type="date" style="width: 350px;" id="aht_end_date" name="aht-end-date">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>AHT Regimen:</h3></legend>
  <input type="text" style="width: 350px;" id="aht_regimen" name="aht-regimen">
</div>
<div style="display: flex; align-items: center; gap: 10px;">
  <legend style="margin: 0;"><h3>AHT Frequency:</h3></legend>
  <input type="text" style="width: 350px;" id="aht_frequency" name="aht-frequency">
</div>

<h2>ANNUAL FOLLOW-UP</h2>
<div style="display: flex; align-items: center; gap: 10px;">
    <legend style="margin: 0;"><h3>Last Follow-up Visit Date:</h3></legend>
    <input type="date" style="width: 350px;" id="last_annual_fup_date" name="last_followup_visit_date">
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <legend style="margin: 0;"><h3>Clinical Findings:</h3></legend>
    <input type="text" style="width: 350px;" id="clinical_examination_findings" name="clinical-findings">
  </div>
<div class="form-section bordered">
    <label><h2>Radiology Investigation Adviced:</h2></label>
    <div class="checkbox-grid" id="radiologyCheckboxes">
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="Mammography With Tomosynthesis">Mammography With Tomosynthesis</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="Sanomammography">Sanomammography</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="CESM">CESM</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="PET CT">PET CT</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="MRI">MRI</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="CT Scan">CT Scan</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="None">None</label>
      <label><input type="checkbox" id="radiology_investigation_advice" name="radiologyCheckboxes" value="Data not available">Data not available</label>
    </div><br>
     <div style="display: flex; align-items: center; gap: 10px;">
      <legend style="margin: 0;"><h3>Radiology Date:</h3></legend>
      <input type="date" style="width: 350px;" id="radioDate" name="radiology-date">
    </div>

    <div style="display: flex; align-items: center; gap: 10px;">
      <legend style="margin: 0;"><h3>Radiology Impression:</h3></legend>
      <input type="text" style="width: 350px;" id="radioImpression" name="radiology-impression">
    </div>
  </div>

  <div class="form-section bordered">
    <label><h2>Other Investigation Adviced:</h2></label>
    <div class="checkbox-grid" id="otherInvestigationCheckboxes">
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="FNAC">FNAC</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="Biopsy">Biopsy</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="VABB">VABB</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="Blood Investigation">Blood Investigation</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="Bone Density Scan">Bone Density Scan</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="Other" >Other</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="None">None</label>
      <label><input type="checkbox" id="other_investigation_adviced" name="otherInvestigationCheckboxes" value="Data not available">Data not available</label>
    </div>
    <legend>If Other's Specify:</legend><input type="text" id="otherTextInput" placeholder="Please specify" style="width: 350px;"><br>

    <div style="display: flex; align-items: center; gap: 10px;">
      <legend style="margin: 0;"><h3>Date:</h3></legend>
      <input type="date" style="width: 350px;" id="otherDate">
    </div>

    <div style="display: flex; align-items: center; gap: 10px;">
      <legend style="margin: 0;"><h3>Impression:</h3></legend>
      <input type="text" style="width: 350px;" id="otherImpression">
    </div>
  </div>
        <div>
        <div class="inline-options"><legend><h3>Recurrence Status:</h3></legend>
        <label><input type="radio" name="recurrence_status" value="yes"> Yes</label>
        <label><input type="radio" name="recurrence_status" value="no"> No</label>
        <label><input type="radio" name="recurrence_status" value="data_not_available">Data Not Available</label>
        <label><input type="radio" name="recurrence_status" value="not_applicable"> Not Applicable</label>
      </div><br>
        <div class="inline-options"><legend><h3>Recurrence Type:</h3></legend>
        <label><input type="radio" name="recurrence_type" value="locoregional_recurrence">Locoregional recurrence</label>
        <label><input type="radio" name="recurrence_type" value="distant_recurrence">Distant recurrence</label>
        <label><input type="radio" name="recurrence_type" value="data_not_available">Data Not Available</label>
        <label><input type="radio" name="recurrence_type" value="not_applicable"> Not Applicable</label></div><br>
      <div style="display: flex; align-items: center; gap: 10px;">
          <legend style="margin: 0;"><h3>Recurrence Date:</h3></legend>
          <input type="date" style="width: 350px; "id="recurrence_date">
        </div>

      <div class="inline-options">
          <legend><h3>Follow-Up Status:</h3></legend>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="survivor_disease_free"> Survivor disease free </label>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="survivor_with_recurrence"> Survivor with recurrence </label>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="decreased"> Decreased </label>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="lost_to_follow-up"> Lost to Follow-Up </label>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="data_not_available"> Data Not Available</label>
          <label><input type="radio" id="follow_up_status" name="followup_status" value="not_applicable"> Not Applicable</label>
          <label for="date_of_death"><strong>Date of Death:</strong></label>
          <input type="date" id="date_of_death" name="date_of_death">
        </div><br>
        <div style="display: flex; align-items: center; gap: 10px;">
          <legend style="margin: 0;"><h3>Next Follow-Up Date:</h3></legend>
          <input type="date" style="width: 350px;" id="followup_date" name="followup_date">
        </div>
      <div style="display: flex; align-items: center; gap: 10px;">
          <legend style="margin: 0;"><h3>Comments:</h3></legend>
          <textarea type="text" placeholder="Enter any comments here...." id="followup_comments"></textarea>
        </div>
      </div>
      <!-- proms -->
<div class="form-section bordered"> 
<h2>PROMS</h2>
<div style="display: flex; align-items: center; gap: 10px;">
    <legend style="margin: 0;"><h3>Annual Follow-Up Rate:</h3></legend>
    <textarea type="text" placeholder="Enter any here...." id="proms_annual_fup_rate"></textarea>
  </div><br>

  <div style="display: flex; align-items: center; gap: 10px;">
    <legend style="margin: 0;"><h3>Comments:</h3></legend>
    <textarea type="text" placeholder="Enter any comments here...." id="proms_comments"></textarea>
  </div>
</div>  <!--PROMS CLOSING-->
</div>
          <button type="submit">Submit</button>
  </div>
</form>
    `,
    "Visits": `
            <table class="table">
                <thead>
                    <tr>
                        <th>Visit Date</th>
                        <th>Visit Type</th>
                        <th>Investigation/Intervention Advised</th>
                        <th>Date of Investigation/Intervention Done</th>
                        <th>Notes</th>
                        <th>Next Visit Date</th>
                    </tr>
                </thead>
                <tbody id="visitTableBody">
                
                </tbody>
            </table>

            <!-- Buttons added here -->
            <div style="display: flex; justify-content: space-between; margin: 15px 0;">
                <button onclick="scrollToVisitForm()" style="padding: 10px 15px; background-color: #007d86; color: white; border: none; border-radius: 5px; cursor: pointer;">Add Details</button>
            </div>
            <form id="visitForm" onsubmit="add_details(event)">
     <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
     <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
    <div class="form-group">
        <label for="visitDate">Visit Date:</label>
        <input type="date" id="visitDate" name="visitDate" required>
    </div>
    
    <div class="form-group">
        <label for="investigation">Investigation/ Intervention Advised:</label>
       <input type="text" id="investigation" name="investigation" required placeholder="Enter investigation type">
    </div>
    
    <div class="form-group">
        <label for="visitType">Visit Type:</label>
  <input type="text" id="visitType" name="visitType" required placeholder="Enter visit type (e.g., Routine, Follow-up)">
    </div>
    
    <div class="form-group">
        <label for="notes">Notes:</label>
        <textarea id="notes" name="notes" rows="4" required></textarea>
    </div>
    
    <div class="form-group">
        <label for="nextVisit">Next Visit Date:</label>
        <input type="date" id="nextVisit" name="nextVisit" required>
    </div>

    <div class="form-group">
        <button type="submit">Submit</button>
    </div>
</form>
        `,
    "Patient Information History":`
<div class="PIHform-container" >
    <form  id="pihForm" onsubmit="pih(event)">
      <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
     <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
      <!-- Patient Identifiers -->
      <div class="section">
        <div class="flex-row">
          <label>Patient ID: <input type="text" name="patient_id" id="patient_id" readonly></label>
          <label>Jehangir ID: <input type="text" name="jehangir_id" id="jehangir_id" readonly></label>
        </div>
        <div class="flex-row">
          <label>File Number: <input type="text" name="file_number" id="file_number" readonly></label>
          <label>Referred By: <input type="text" name="referred_by" id="referred_by" readonly></label>
        </div>
        <label>Date: <input type="date" name="date" id="date" readonly></label>
      </div>

      <!-- Section 2 -->
      <div class="section">
        <label>Name: <input type="text" name="name" id="name" readonly></label>
        <label>Age: <input type="number" name="age" id="age" readonly></label>
        <div class="flex-row">
        <label>Gender:
          <select name="gender" id="gender" readonly>
            <option value="">--Please choose an option--</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="T">Third Gender</option>
          </select>
        </label>
          <label>Date of Birth: <input type="date" name="dob" id="dob" readonly></label>
          <label>Place of Birth: <input type="text" name="birthplace" id="birthplace" readonly></label>
          <label>Identity Card / Number: <input type="text" name="identity_card" id="identity_card" readonly></label>
          <label>ID Number: <input type="text" name="id_number" id="id_number" readonly></label>
        </div>
        <label>Date of First Visit: <input type="date" name="first_visit" id="date" readonly></label>
        <label>Permanent Address:
          <textarea name="perm_address" class="address-textarea" id="perm_address" readonly></textarea>
        </label>
        <label>Current Address:
          <textarea name="curr_address" class="address-textarea" id="curr_address" readonly></textarea>
        </label>
    </div>

      <!-- Section 3 -->
      <div class="section">
        <div class="flex-row">
          <label>Phone Number: <input type="text" name="phone" id="phone" readonly ></label>
          <label>Alternate Number: <input type="text" name="alternate_number" id="alternate_number" readonly></label>
        </div>
        <label>Occupation: <input type="text" name="occupation" id="occupation" readonly></label>
        <label>Email ID: <input type="email" name="email" id="email" readonly></label>
      </div>

      <!-- Section 4 -->
      <div class="section">
        <div class="flex-row">
          <label>Height: <input type="text" name="height" id="height"></label>
          <label>Weight: <input type="text" name="weight" id="weight"></label>
          <label>BMI: <input type="text" name="bmi" id="bmi"></label>
        </div>
        <div class="flex-row income">
          <label>Annual Household Income:</label>
          <label><input type="radio" name="income" value="0–2.5"> 0–2.5 Lakhs</label>
          <label><input type="radio" name="income" value="2.5–5"> 2.5–5 Lakhs</label>
          <label><input type="radio" name="income" value="5–10"> 5–10 Lakhs</label>
          <label><input type="radio" name="income" value="10"> >10 Lakhs</label>
        </div>
        <label>Nutritional Supplements:
          <input type="radio" name="supplement" value="yes" id="supplement"> Yes
          <input type="radio" name="supplement" value="no" id="supplement"> No
          <input type="radio" name="supplement" value="data_not_available"> Data not available
          <input type="radio" name="supplement" value="not_applicable"> Not applicable
          Type: <input type="text" id="supplementType">
        </label>
        <label>Quantity: <input type="text" id="quantity"></label>
        <label>Duration of Use: <input type="text" id="usage"></label>
      </div>
<div class="section">
  <label>Physical Activity:
    <input type="radio" id="physical_yes" name="physical_activity_y_n" value="yes"> Yes
    <input type="radio" id="physical_no" name="physical_activity_y_n" value="no"> No
    <input type="radio" name="physical_activity_y_n" value="data_not_available"> Data not available
    <input type="radio" name="physical_activity_y_n" value="not_applicable"> Not applicable
  </label>
  <label>Type: <input type="text" id="type_physical_activity" name="type_physical_activity"></label>
  <label>Frequency: <input type="text" id="frequency_physical_activity" name="frequency_physical_activity"></label>

  <label>Diet:</label>
  <div class="checkbox-group">
    <label><input type="checkbox" id="diet_vegetarian" name="diet" value="vegetarian"> Vegetarian</label>
    <label><input type="checkbox" id="diet_non_vegetarian" name="diet" value="non_vegetarian"> Non-Vegetarian</label>
    <label><input type="checkbox" id="diet_ovo_vegetarian" name="diet" value="ovo_vegetarian"> Ovo-Vegetarian</label>
    <label><input type="checkbox" id="diet_other" name="diet" value="other"> Other</label>
  </div>

  <label>Alcohol Consumption:
    <input type="radio" id="alcohol_yes" name="alcohol_y_n" value="yes"> Yes
    <input type="radio" id="alcohol_no" name="alcohol_y_n" value="no"> No<br>    
    <input type="radio" name="alcohol_y_n" value="data_not_available"> Data not available
    <input type="radio" name="alcohol_y_n" value="not_applicable"> Not applicable
    Since age: <input type="text" id="alcohol_age" name="alcohol_consumption_age_yrs">
  </label>
  <label>Quantity per week: <input type="text" id="alcohol_quantity" name="quantity_alcohol_per_week"></label>
  <label>Duration: <input type="text" id="alcohol_duration" name="duration_alcohol_consumption"></label>
  <label>Additional Comments: <input type="text" id="alcohol_comments" name="comments_alcohol"></label>

  <label>Tobacco Exposure:
    <input type="radio" id="tobacco_yes" name="tobacco_y_n" value="yes"> Yes
    <input type="radio" id="tobacco_no" name="tobacco_y_n" value="no"> No
    <input type="radio" name="tobacco_y_n" value="data_not_available"> Data not available
    <input type="radio" name="tobacco_y_n" value="not_applicable"> Not applicable
  </label>
  <label>Mode:</label>
  <label><input type="checkbox" id="tobacco_home" name="tobacco_exposure_modes" value="home"> Home</label>
  <label><input type="checkbox" id="tobacco_work" name="tobacco_exposure_modes" value="work"> Work</label>
  <label><input type="checkbox" id="tobacco_commute" name="tobacco_exposure_modes" value="commute"> Commute</label>
  <label><input type="checkbox" id="tobacco_social" name="tobacco_exposure_modes" value="social"> Social</label>
  <label><input type="checkbox" id="tobacco_social" name="tobacco_exposure_modes" value="none"> none</label>

  <label>Type Consumed:</label>
  <label><input type="checkbox" id="cigarette" name="tobacco_types" value="cigarette"> Cigarette</label>
  <label><input type="checkbox" id="beedi" name="tobacco_types" value="beedi"> Beedi</label>
  <label><input type="checkbox" id="gutkha" name="tobacco_types" value="gutkha"> Gutkha</label>
  <label><input type="checkbox" id="hookah" name="tobacco_types" value="hookah"> Hookah</label>
  <label><input type="checkbox" id="patch" name="tobacco_types" value="patch"> Patch</label>
  <label><input type="checkbox" id="tobacco_other" name="tobacco_types" value="other"> Other</label>
  <label><input type="checkbox" id="tobacco_social" name="tobacco_exposure_modes" value="none"> none</label>

  <label>Consumption since age: <input type="text" id="tobacco_age" name="tobacco_consumption_age_yrs"></label>
  <label>Frequency: <input type="text" id="tobacco_frequency" name="tobacco_frequency"></label>
  <label>Quantity per week: <input type="text" id="tobacco_quantity" name="quantity_tobacco_per_week"></label>
  <label>Duration: <input type="text" id="tobacco_duration" name="duration_tobacco_consumption"></label>
  <label>Additional Comments: <input type="text" id="tobacco_comments" name="comments_tobacco"></label>
  <label>Other Habits: <input type="text" id="other_habits" name="other_deleterious_habits"></label>
</div>
<div class="section">
  <label for="marital_status">Marital Status:
    <select name="marital_status" id="marital_status">
      <option value="">--Select--</option>
      <option>Single</option>
      <option>Married</option>
      <option>Divorced</option>
      <option>Widowed</option>
    </select>
  </label>

  <h3>Reproductive History</h3>

  <label>Reproductive History:
    <input type="radio" name="children" id="children_yes" value="yes"> Yes
    <input type="radio" name="children" id="children_no" value="no"> No
  </label>

  <div class="flex-row">
    <label for="daughters">Daughters: <input type="number" id="daughters"></label>
    <label for="sons">Sons: <input type="number" id="sons"></label>
  </div>

  <div class="flex-row">
    <label for="age_at_menarche">Age at Menarche: <input type="number" id="age_at_menarche"></label>
    <label for="period_type">Period Type: <input type="text" id="period_type"></label>
  </div>

  <label for="last_menstrual_period">Last Menstrual Period:
    <input type="date" id="last_menstrual_period">
  </label>

  <div class="flex-row">
    <label for="menopause_status">Menopausal Status: <input type="text" id="menopause_status"></label>
    <label for="age_at_menopause">Age at Menopause: <input type="number" id="age_at_menopause"></label>
  </div>

  <label for="menopause_complications">Menopause Complications:
    <textarea id="menopause_complications" placeholder="Enter any complications or symptoms related to menopause"></textarea>
  </label>

  <div class="flex-row">
    <label for="conceptions">Conceptions: <input type="number" id="conceptions"></label>
    <label for="pregnancy">Pregnancy: <input type="number" id="pregnancy"></label>
    <label for="abortions">Abortions: <input type="number" id="abortions"></label>
  </div>

    <div class="medical-history-section">
  <h4>Other Medical History</h4>
  <table class="medical-history-table">
    <thead>
      <tr>
        <th>Medical History</th>
        <th>Year of Diagnosis</th>
        <th>Treatment</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><input type="text" placeholder="e.g., Hypertension" id="medical_first"></td>
        <td><input type="text" placeholder="e.g., 2015" id="year_first"></td>
        <td><input type="text" placeholder="e.g., Medication" id="treatment_first"></td>
      </tr>
      <tr>
        <td><input type="text" id="medical_second"></td>
        <td><input type="text" id="year_second"></td>
        <td><input type="text" id="treatment_second"></td>
      </tr>
      <tr>
        <td><input type="text" id="medical_third"></td>
        <td><input type="text" id="year_third"></td>
        <td><input type="text" id="treatment_third"></td>
      </tr>
      <tr>
        <td><input type="text" id="medical_fourth"></td>
        <td><input type="text" id="year_fourth"></td>
        <td><input type="text" id="treatment_fourth"></td>
      </tr>
    </tbody>
  </table>
</div>
</div>
      <!-- Section 7/8 -->
      <div class="section">
        <div class="flex-row">
          <label>Complaints Detected By:</label>
        <label><input name="complaints_detected" type="checkbox" value="Self"> Self</label>
        <label><input name="complaints_detected" type="checkbox" value="Physician"> Physician</label>
        <label><input name="complaints_detected" type="checkbox" value="Physician"> Screening Camp</label>
        <label><input type="checkbox" name="complaints_detected" value="none" value="none"> None</label>
        <label>Date of Detection of current complaints: <input type="date" id="data_detection" name="complaint_detection_date"></label>
        </div>
                <label>Current Symptoms:</label>
        <table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th rowspan="2">Symptoms</th>
      <th colspan="2">Duration</th>
    </tr>
    <tr>
      <th>Left Breast</th>
      <th>Right Breast</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><input type ="radio" name="clinical_sign1" value="pain">Pain or tenderness</td>
      <td><input type="text" id="pain_left" /></td>
      <td><input type="text" id="pain_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign2"  value="lumps">Lumps</td>
      <td><input type="text" id="lump_left" /></td>
      <td><input type="text" id="lump_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign3" value="discharge">Nipple Discharge</td>
      <td><input type="text" id="discharge_left" /></td>
      <td><input type="text" id="discharge_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign4"  value="retraction">Nipple Retraction</td>
      <td><input type="text" id="retraction_left" /></td>
      <td><input type="text" id="retraction_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign5" value="dimpling">Dimpling</td>
      <td><input type="text" id="dimpling_left" /></td>
      <td><input type="text" id="dimpling_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign6"  value="discolouration">Discolouration</td>
      <td><input type="text" id="discoloration_left" /></td>
      <td><input type="text" id="discoloration_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign7"  value="ulceration">Ulceration</td>
      <td><input type="text" id="ulceration_left" /></td>
      <td><input type="text" id="ulceration_right" /></td>
    </tr>
    <tr>
      <td><input type ="radio" name="clinical_sign8" value="eczema">Eczema</td>
      <td><input type="text" id="eczema_left" /></td>
      <td><input type="text" id="eczema_right" /></td>
    </tr>t
  </tbody>
</table>
       <label>Age at Diagnosis: <input type="number" id="age_diagnosis"></label>
        <label>Duration of current complaints: <input type="text" id="duration"></label>
        <label>Metastasis Symptoms:
          <input type="radio" name="metastasis" value="yes"> Yes
          <input type="radio" name="metastasis" value="no"> No
          <input type="radio" name="metastasis" value="data_not_available"> Data not available
          <input type="radio" name="metastasis" value="not_applicable"> Not applicable
          </label>
          
  <label>Bone Pain:
    <input type="radio" name="bone_pain" value="yes"> Yes
    <input type="radio" name="bone_pain" value="no"> No
    <input type="radio" name="bone_pain" value="data_not_available"> Data not available
    <input type="radio" name="bone_pain" value="not_applicable"> Not applicable
  </label>

  <label>Cough:
    <input type="radio" name="cough" value="yes"> Yes
    <input type="radio" name="cough" value="no"> No
    <input type="radio" name="cough" value="data_not_available"> Data not available
    <input type="radio" name="cough" value="not_applicable"> Not applicable
  </label>

  <label>Jaundice:
    <input type="radio" name="jaundice" value="yes"> Yes
    <input type="radio" name="jaundice" value="no"> No
    <input type="radio" name="jaundice" value="data_not_available"> Data not available
    <input type="radio" name="jaundice" value="not_applicable"> Not applicable
  </label>

  <label>Headache:
    <input type="radio" name="headache" value="yes"> Yes
    <input type="radio" name="headache" value="no"> No
    <input type="radio" name="headache" value="data_not_available"> Data not available
    <input type="radio" name="headache" value="not_applicable"> Not applicable
  </label>

  <label>Weight Loss:
    <input type="radio" name="weight_loss" value="yes"> Yes
    <input type="radio" name="weight_loss" value="no"> No
    <input type="radio" name="weight_loss" value="data_not_available"> Data not available
    <input type="radio" name="weight_loss" value="not_applicable"> Not applicable
  </label>

    <label>Previous Cancer History:use";" to differentiate between multiple cancers if present</label>
    <label>Type of Previous Cancer: <input type="text" id="type_previous_cancer"></label>
    <label>Year of Diagnosis: <input type="text" id="year_diagnosed_previous_cancer"></label>

  <div class="table-scroll">
  <table class="treatment-table">
    <thead>
      <tr>
        <th>Type</th>
        <th>Details of Treatment Taken</th>
        <th>Duration of Treatment</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><label><input type="radio" name="treatment" value="surgery"> Surgery</label></td>
        <td><input type="text" placeholder="Details" id="details_1"></td>
        <td><input type="text" placeholder="e.g., 6 months" id="duration_1"></td>
      </tr>
      <tr>
        <td><label><input type="radio" name="treatment2" value="radiation"> Radiation</label></td>
        <td><input type="text" id="details_2"></td>
        <td><input type="text" id="duration_2"></td>
      </tr>
      <tr>
        <td><label><input type="radio" name="treatment3" value="chemotherapy"> Chemotherapy</label></td>
        <td><input type="text"id="details_3"></td>
        <td><input type="text"id="duration_3"></td>
      </tr>
      <tr>
        <td><label><input type="radio" name="treatment4" value="hormone"> Hormone</label></td>
        <td><input type="text"id="details_4"></td>
        <td><input type="text"id="duration_4"></td>
      </tr>
      <tr>
        <td><label><input type="radio" name="treatment" value="alternative"> Alternative Therapy</label></td>
        <td><input type="text"id="details_5"></td>
        <td><input type="text"id="duration_5"></td>
      </tr>
      <tr>
        <td><label><input type="radio" name="treatment" value="home_remedies"> Home Remedies</label></td>
        <td><input type="text"id="details_6"></td>
        <td><input type="text" id="duration_6"></td>
      </tr>
    </tbody>
  </table>
</div>
<br>
    <label>Family History: Siblings 
  <input type="radio" name="siblings" value="yes"> Yes
  <input type="radio" name="siblings" value="no"> No
  <input type="radio" name="siblings" value="data_not_available"> Data not available
  <input type="radio" name="siblings" value="not_applicable"> Not applicable
  </label>
  <label>Brothers:<input type="number" id="brothers"> Sisters: <input type="number" id="sisters"></label>
<div>
  <div class="table-scroll">
  <table class="cancer-history-table">
    <thead>
      <tr>
        <th>Type of Cancer</th>
        <th>Degree of Relation</th>
        <th>Type of Relation</th>
        <th>Age at Diagnosis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><input type="text" placeholder="e.g., Breast Cancer" id="cancer_first"></td>
        <td><input type="text" placeholder="e.g., 1st degree" id="degree_first"></td>
        <td><input type="text" placeholder="e.g., Mother" id="relation_first"></td>
        <td><input type="number" placeholder="Age" id="age_first"></td>
      </tr>
      <tr>
        <td><input type="text" id="cancer_second"></td>
        <td><input type="text" id="degree_second"></td>
        <td><input type="text" id="relation_second"></td>
        <td><input type="number"id="age_second"></td>
      </tr>
    </tbody>
  </table>
</div><br>
        <label>USG: <input type="text" id="usg_abdomen"></label>
        <label>Diagnosis USG Abdomen:</label><textarea placeholder="Enter here" id="diag_usg"></textarea>
        <label>Details Diagnosis USG Abdomen:</label><textarea placeholder="Enter here" id="detail_diag_usg"></textarea>
        <label>CECT ABD Thorax:</label><textarea placeholder="Enter here" id="cect"></textarea>
        <label>Visceral Metastasis CECT ABD Thorax:</label><textarea placeholder="Enter here" id="visceral_cect"></textarea>
        <label>Details Visceral Metastasis CECT ABD Thorax:</label><textarea placeholder="Enter here" id="cect_thorax"></textarea>
        <label> Pet Scan:</label><textarea placeholder="Enter here" id="pet"></textarea>
        <label>Visceral Metastasis Pet Scan:</label><textarea placeholder="Enter here" id="visceral_pet"></textarea>
        <label>Detail Visceral Metastasis Pet Scan:</label><textarea placeholder="Enter here" id="detail_pet_scan"></textarea>
        <label>Skeletal Metastasis Pet Scan:</label><textarea placeholder="Enter here" id="skeletal_pet"></textarea>
        <label>Detail Skeletal Metastasis Pet Scan:</label><textarea placeholder="Enter here" id="detail_skeletal_scan"></textarea>
        <label>Bone Scan:</label><textarea placeholder="Enter here" id="bone_scan"></textarea>
        <label>Skeletal Metastasis Bone Scan:</label><textarea placeholder="Enter here" id="skelatal_metasis_bone"></textarea>
        <label>Detail Skeletal Metastasis Bone Scan:</label><textarea placeholder="Enter here" id="Detail_Skeletal_Metastasis_Bone"></textarea><br>
        <label>Notes:</label><textarea placeholder="Enter here" id="pih_notes"></textarea><br>
        </div>
      
  <button type="submit">Submit</button>
      </form>
    </div>
    `,
    "Clinical Examination":`
    <div class="clinical-container">
      <h2>Breast Assessment</h2>
      <form id="clinical" onsubmit="clinical_exam(event)">
      <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
     <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
       <div class="form-row">
  <label>Arm Edema:</label>
  <div class="options-group">
    <label><input type="radio" name="arm_edema" id="arm_edema_right" value="Right" /> Right</label>
    <label><input type="radio" name="arm_edema" id="arm_edema_left" value="Left" /> Left</label>
    <label><input type="radio" name="arm_edema" id="arm_edema_both" value="Both" /> Both</label>
    <label><input type="radio" name="arm_edema" id="arm_edema_absent" value="Absent" /> Absent</label>
  </div>
</div>

<div class="form-row">
  <label>Breast Size:</label>
  <div class="options-group">
    <label><input type="radio" name="breast_size" id="breast_size_xs" value="Extra Small" /> Extra Small</label>
    <label><input type="radio" name="breast_size" id="breast_size_s" value="Small" /> Small</label>
    <label><input type="radio" name="breast_size" id="breast_size_m" value="Medium" /> Medium</label>
    <label><input type="radio" name="breast_size" id="breast_size_l" value="Large" /> Large</label>
  </div>
</div>

<div class="form-row">
  <label>Ptosis:</label>
  <div class="options-group">
    <label><input type="radio" name="ptosis" id="ptosis_1" value="Grade 1(mid)" /> Grade 1(mid)</label>
    <label><input type="radio" name="ptosis" id="ptosis_2" value="Grade 2(moderate)" /> Grade 2(moderate)</label>
    <label><input type="radio" name="ptosis" id="ptosis_3" value="Grade 3(Advanced)" /> Grade 3(Advanced)</label>
    <label><input type="radio" name="ptosis" id="ptosis_pseudo" value="Pseudoptosis" /> Pseudoptosis</label>
    <label><input type="radio" name="ptosis" id="ptosis_pm" value="Parenchymal Maldistribution" /> Parenchymal Maldistribution</label>
    <label><input type="radio" name="ptosis" id="ptosis_pm" value="No Ptosis"/>No Ptosis</label>
  </div>
</div>

<div class="form-row">
  <label>Bra Size:</label>
  <div class="input-group">
    <input type="text" name="bra_size_number" id="bra_size_number" placeholder="e.g. 34" />
    <label class="inline-label">Bra Size (Cup):</label>
    <input type="text" name="bra_size_cup" id="bra_size_cup" placeholder="e.g. B" />
  </div>
</div>

<div class="form-row">
  <label>Lump in the Breast:</label>
  <div class="options-group">
    <label><input type="radio" name="lump" id="lump_def" value="Definitely Palpable" /> Definitely Palpable</label>
    <label><input type="radio" name="lump" id="lump_vague" value="Vaguely Palpable" /> Vaguely Palpable</label>
    <label><input type="radio" name="lump" id="lump_diffuse" value="Diffuse" /> Diffuse</label>
    <label><input type="radio" name="lump" id="lump_no" value="No" /> No</label>
  </div>
</div>

<div class="form-row">
  <label>Mastitis Type:</label>
  <div class="options-group">
    <label><input type="radio" name="mastitis" id="mastitis_diffuse" value="Diffuse" /> Diffuse</label>
    <label><input type="radio" name="mastitis" id="mastitis_sectoral" value="Sectoral" /> Sectoral</label>
  </div>
</div>

<div class="form-row">
  <label>Tenderness:</label>
  <div class="options-group">
    <label><input type="radio" name="tenderness" id="tenderness_right" value="Right" /> Right</label>
    <label><input type="radio" name="tenderness" id="tenderness_left" value="Left" /> Left</label>
    <label><input type="radio" name="tenderness" id="tenderness_both" value="Both" /> Both</label>
    <label><input type="radio" name="tenderness" id="tenderness_absent" value="Absent" /> Absent</label>
  </div>
</div>

<div class="form-row">
  <label>Nipple Retraction:</label>
  <div class="options-group">
    <label><input type="radio" name="nipple_retraction" id="nipple_right" value="Right" /> Right</label>
    <label><input type="radio" name="nipple_retraction" id="nipple_left" value="Left" /> Left</label>
    <label><input type="radio" name="nipple_retraction" id="nipple_both" value="Both" /> Both</label>
    <label><input type="radio" name="nipple_retraction" id="nipple_absent" value="Absent" /> Absent</label>
  </div>
</div>

<div class="form-row">
  <label>Discharge:</label>
  <div class="options-group">
    <label><input type="radio" name="discharge" id="discharge_right" value="Right" /> Right</label>
    <label><input type="radio" name="discharge" id="discharge_left" value="Left" /> Left</label>
    <label><input type="radio" name="discharge" id="discharge_both" value="Both" /> Both</label>
    <label><input type="radio" name="discharge" id="discharge_absent" value="Absent" /> Absent</label>
  </div>
</div>

<div class="form-row">
  <label>Discharge Type:</label>
  <div class="options-group">
    <label><input type="radio" name="discharge_type" id="discharge_serous" value="Serous" /> Serous</label>
    <label><input type="radio" name="discharge_type" id="discharge_milky" value="Milky" /> Milky</label>
    <label><input type="radio" name="discharge_type" id="discharge_brown" value="Brown" /> Brown</label>
    <label><input type="radio" name="discharge_type" id="discharge_bloody" value="Bloody" /> Bloody</label>
  </div>
</div>

<div class="form-row">
  <label>Skin Change:</label>
  <div class="options-group">
    <label><input type="radio" name="skin_change" id="skin_right" value="Right" /> Right</label>
    <label><input type="radio" name="skin_change" id="skin_left" value="Left" /> Left</label>
    <label><input type="radio" name="skin_change" id="skin_both" value="Both" /> Both</label>
    <label><input type="radio" name="skin_change" id="skin_absent" value="Absent" /> Absent</label>
  </div>
</div>

<div class="form-row">
  <label>Skin Change Type:</label>
  <div class="options-group">
    <label><input type="checkbox" name="skin_change_type[]" value="Dimpling" id="skin_dimpling" /> Dimpling</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Ulceration" id="skin_ulceration" /> Ulceration</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Discolouration" id="skin_discoloration" /> Discolouration</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Eczema" id="skin_eczema" /> Eczema</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Edema" id="skin_edema" /> Edema</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Redness" id="skin_redness" /> Redness</label>
    <label><input type="checkbox" name="skin_change_type[]" value="Peau d’Orange" id="skin_pdo" /> Peau d’Orange</label>
  </div>
</div>

<div class="form-row">
  <label>Location Right:</label>
  <div class="options-group">
    <label><input type="checkbox" name="location_right[]" value="UOQ" id="loc_right_uoq" /> UOQ</label>
    <label><input type="checkbox" name="location_right[]" value="UIQ" id="loc_right_uiq" /> UIQ</label>
    <label><input type="checkbox" name="location_right[]" value="LOQ" id="loc_right_loq" /> LOQ</label>
    <label><input type="checkbox" name="location_right[]" value="LIQ" id="loc_right_liq" /> LIQ</label>
    <label><input type="checkbox" name="location_right[]" value="CQ" id="loc_left_liq" /> CQ</label>
  </div>
</div>

<div class="form-row">
  <label>Location Left:</label>
  <div class="options-group">
    <label><input type="checkbox" name="location_left[]" value="UOQ" id="loc_left_uoq" /> UOQ</label>
    <label><input type="checkbox" name="location_left[]" value="UIQ" id="loc_left_uiq" /> UIQ</label>
    <label><input type="checkbox" name="location_left[]" value="LOQ" id="loc_left_loq" /> LOQ</label>
    <label><input type="checkbox" name="location_left[]" value="LIQ" id="loc_left_liq" /> LIQ</label>
    <label><input type="checkbox" name="location_left[]" value="CQ" id="loc_left_liq" /> CQ</label>
  </div>
</div>

<div class="form-row">
  <label>Location of Lesion Category:</label>
  <input type="text" name="lesion_location_category" id="lesion_location_category" placeholder="e.g. Unilateral or Bilateral" />
</div>
<div class="form-row">
  <label>Size:</label>
  <div class="options-group">
    <label><input type="radio" name="size" value="< 2 cm" id="size_small" /> &lt; 2 cm</label>
    <label><input type="radio" name="size" value="2–5 cm" id="size_medium" /> 2–5 cm</label>
    <label><input type="radio" name="size" value="> 5 cm" id="size_large" /> &gt; 5 cm</label>
    <label><input type="radio" name="size" value="Nil" id="size_nil" /> Nil</label>
  </div>
</div>

<div class="form-row">
  <label>Consistency:</label>
  <div class="options-group">
    <label><input type="radio" name="consistency" id="consistency_soft" value="Soft" /> Soft</label>
    <label><input type="radio" name="consistency" id="consistency_firm" value="Firm" /> Firm</label>
    <label><input type="radio" name="consistency" id="consistency_hard" value="Hard" /> Hard</label>
    <label><input type="radio" name="consistency" id="consistency_cystic" value="Cystic" /> Cystic</label>
    <label><input type="radio" name="consistency" id="consistency_mobile" value="Mobile" /> Mobile</label>
  </div>
</div>

<div class="form-row">
  <label>Sternal notch to nipple distance (cms):</label>
  <input type="text" name="sternal_to_nipple" id="sternal_to_nipple" />
</div>

<div class="form-row">
  <label>Tumor distance from nipple:</label>
  <input type="text" name="tumor_distance" id="tumor_distance" />
</div>

<div class="form-row">
  <label>Distance from IM crease:</label>
  <input type="text" name="im_crease_distance" id="im_crease_distance" />
</div>

<div class="form-row">
  <label>Skin Tethering:</label>
  <input type="text" name="skin_tethering" id="skin_tethering" />
</div>

<div class="form-row">
  <label>Local Edema:</label>
  <input type="text" name="local_edema" id="local_edema" />
</div>

<div class="form-row">
  <label>Tumor Breast Ratio:</label>
  <input type="text" name="tumor_breast_ratio" id="tumor_breast_ratio" />
</div>
<div class="form-row">
            <label>Fixity:</label>
            <div class="options-group">
                <label><input type="radio" name="fixity" value="Skin"> Skin</label>
                <label><input type="radio" name="fixity" value="Chest Wall"> Chest Wall</label>
                <label><input type="radio" name="fixity" value="Pec. Muscle"> Pec. Muscle</label>
                <label><input type="radio" name="fixity" value="Not Fixed"> Not Fixed</label>
            </div>
        </div>

         <div class="section-box">
        <h3 class="section-header">Palpable Nodes (Axillary)</h3>

        <div class="form-row">
          <label> Location:</label>
          <div class="options-group">
            <label
              ><input
                type="radio"
                name="axillary_location"
                id="auxillary_nodes_location_right"
                value="right"
              />
              Right</label
            >
            <label
              ><input
                type="radio"
                name="axillary_location"
                id="auxillary_nodes_location_left"
                value="left"
              />
              Left</label
            >
            <label
              ><input
                type="radio"
                name="axillary_location"
                id="auxillary_nodes_location_both"
                value="both"
              />
              Both</label
            >
            <label
              ><input
                type="radio"
                name="axillary_location"
                id="auxillary_nodes_location_absent"
                value="absent"
              />
              Absent</label
            >
          </div>
        </div>
        <div class="form-row">
          <label>Fixity:</label>
          <div class="options-group">
            <label
              ><input
                type="radio"
                name="axillary_fixity"
                id="auxillary_node_fixity_yes"\
                value="yes"
              />
              Yes</label
            >
            <label
              ><input
                type="radio"
                name="axillary_fixity"
                id="auxillary_node_fixity_no"
                value="no"
              />
              No</label
            >
          </div>
        </div>
        <div class="form-row">
          <label>Size:</label>
          <input type="text" id="auxillary_node_size" />
        </div>
        <div class="form-row">
          <label>Number:</label>
          <input type="text" id="auxillary_node_number" />
        </div>
      </div>

      <div class="section-box">
        <h3 class="section-header">Supraclavicular Node</h3>

        <div class="form-row">
          <label> Location:</label>
          <div class="options-group">
            <label
              ><input
                type="radio"
                name="supraclav_location"
                id="supraclavicular_nodes_location_right"
                value="right"
              />
              Right</label
            >
            <label
              ><input
                type="radio"
                name="supraclav_location"
                id="supraclavicular_nodes_location_left"
                value="left"
              />
              Left</label
            >
            <label
              ><input
                type="radio"
                name="supraclav_location"
                id="supraclavicular_nodes_location_both"
                value="both"
              />
              Both</label
            >
            <label
              ><input
                type="radio"
                name="supraclav_location"
                id="supraclavicular_nodes_location_absent"
                value="absent"
              />
              Absent</label
            >
          </div>
        </div>
        <div class="form-row">
          <label>Fixity:</label>
          <div class="options-group">
            <label
              ><input
                type="radio"
                name="supraclav_fixity"
                id="supraclavicular_nodes_fixity_yes"
                value="yes"
              />
              Yes</label
            >
            <label
              ><input
                type="radio"
                name="supraclav_fixity"
                id="supraclavicular_nodes_fixity_no"
                value="no"
              />
              No</label
            >
          </div>
        </div>
        <div class="form-row">
          <label>Size:</label>
          <input type="text" id="supraclavicular_nodes_size" />
        </div>
        <div class="form-row">
          <label>Number:</label>
          <input type="text" id="supraclavicular_nodes_number" />
        </div>
      </div>
            <div class="form-row">
        <label>Clinical Stage Breast Examination:</label>
        <input type="text" id="breast_examination"/>
      </div>

      <div class="form-row">
        <label>Arm Circumference (cms):</label>
        <div class="input-group">
          <input type="text" id="arm_circumferance" />
          <label class="inline-label">Arm Volume (cc):</label>
          <input type="text" id="arm_volume" />
          <label class="inline-label">Arm to elbow (cms):</label>
          <input type="text" id="arm_elbow" />
        </div>
      </div>
      <div class="form-row">
        <label>Contralateral Breast:</label>
        <div class="options-group">
    <label><input type="radio" name="contralateral" value="normal" /> Normal</label>
    <label><input type="radio" name="contralateral" value="diffuse_mastitis" /> Diffuse Mastitis</label>
    <label><input type="radio" name="contralateral" value="localised_mastitis" /> Localised Mastitis</label>
        </div>
      </div>

      <div class="form-row">
        <label>Consent:</label>
        <div class="options-group">
        <label><input type="radio" name="consent" value="yes" /> Yes</label>
        <label><input type="radio" name="consent" value="no" /> No</label>
        <label><input type="radio" name="consent" value="discussed" /> Discussed</label>
        </div>
      </div>
      <div class="form-row">
        <label>Diagnosis and Advice/Notes:</label>
        <textarea rows="4" id="diag_notes"></textarea>
      </div>

      <div class="form-row">
        <label>Status of the Disease:</label>
        <input type="text" id="status_disease"/>
      </div>
      <div class="form-row">
        <label>ECOG:</label>
        <input type="text" id="clinical_ecog"/>
      </div>

      <div class="form-row">
        <label>On examination notes:</label>
        <input type="text" id="clinical_notes"/>
      </div>
      <div class="form-row">
        <label>Provisional Diagnosis:</label>
        <input type="text" id="Provisional_Diagnosis"/>
      </div>

      <div class="form-row">
        <label>Follow-up advised:</label>
        <input type="text" id="clinical_followup"/>
      </div>
      <div class="form-row">
        <label>Comments:</label>
        <input type="text" id="comments"/>
      </div>
      <div class="form-row">
  <label>Location Picture:</label>
  <input type="file" name="location_picture" id="location_picture" multiple />
</div>
        <div class="clinical_button">
            <button type="submit">Submit</button>
        </div>
      </form>
    </div>
    `,
    "Radiology":`
        <div class="radiology">
    <form id="radiologyForm"  onsubmit="radiology(event)">
    <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
    <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">


<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Surgery Date</legend><input type="date" name="surgery_date_notes" id="surgery_date">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📍 Lesion Location</legend><input type="text" name="lesion_location_notes" id="lesion_location">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔄 Pre and Post Surgery</legend><input type="text" name="pre_and_post_surgery_notes" id="pre_and_post_surgery">
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Tomography Y/N</legend><input type="text" name="tomography_y_n_notes" id="tomography_y_n" list="y/n_datalist">
        <datalist id="y/n_datalist">
        <option value="Yes">
        <option value="No">
    </datalist></div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🖥️ Modality</legend><input type="text" name="modality_notes" id="modality">
    </div>
</div>

<div id="Section" class="form-section">
    <h1 style="text-align: center; font-family: 'Georgia', serif;">Mammography</h1>
    <div class="input-legend-pair">
        <legend>🩻 Mammography</legend><input type="text" name="mammography_notes" id="mammography"></div>
    <div class="input-legend-pair">
        <legend>📆 Mammography Date</legend><input type="date" name="mammography_date_notes" id="mammography_date"></div>
    <div class="input-legend-pair">
        <legend>🏥 Mammography Place</legend><input type="text" name="mammography_place_notes" id="mammography_place"></div>
    <div class="input-legend-pair">
        <legend>🧾 Mammography Indication</legend><input type="text" name="mammography_indication_notes" id="mammography_indication"></div>
    <div class="input-legend-pair">
        <legend>🫁 Mammography Breast</legend><input type="text" name="mammography_breast_notes" id="mammography_breast"></div>
    <div class="input-legend-pair">
        <legend>🔢 Mammography Mass Number</legend><input type="text" name="mammography_mass_number_notes" id="mammography_mass_number">
    </div>
    <div class="input-legend-pair">
        <legend>📌 Mammography Mass Location 1</legend><input type="text" name="mammography_mass_location_1_notes" id="mammography_mass_location_1"></div>
    <div class="input-legend-pair">
        <legend>📌 Mammography Mass Location 2</legend><input type="text" name="mammography_mass_location_2_notes" id="mammography_mass_location_2"></div>
    <div class="input-legend-pair">
        <legend>🔷 Mammography Mass Shape</legend><input type="text" name="mammography_mass_shape_notes" id="mammography_mass_shape">
    </div>

<div class="measurement-container">
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📐 Mammography Mass Margin</legend><input type="text" name="mammography_mass_margin_notes" id="mammography_mass_margin">
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📏 Mammography Mass Nipple(In Cm)</legend><input type="text" name="mammography_mass_nipple_cm_notes" id="mammography_mass_nipple_cm">
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📏 Mammography Mass Size</legend><input type="text" name="mammography_mass_size_notes" id="mammography_mass_size"></div>
</div>
<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📐 Mammography Mass Size Unit</legend><input type="text" name="mammography_mass_size_unit_notes" id="mammography_mass_size_unit">
</div>
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>🔢 Mammography Calcification Number</legend><input type="text" name="mammography_calcification_number_notes" id="mammography_calcification_number">
</div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📌 Mammography Calcification Location</legend><input type="text" name="mammography_calcification_location_notes" id="mammography_calcification_location"></div>
    <div class="input-legend-pair">
        <legend>🧬 Mammography Calcification Type</legend><input type="text" name="mammography_calcification_type_notes" id="mammography_calcification_type"></div>
</div>
<div class="form-section">
        <legend>📝 Mammography Calcification Comments</legend>
        <textarea placeholder="Enter here" type="text" name="mammography_calcification_comments_notes" id="mammography_calcification_comments"></textarea></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧍‍♀️ Mammography Skin Involvement</legend><input type="text" name="mammography_skin_involvement_notes" id="mammography_skin_involvement">
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📈 Density on MMG</legend><input type="text" name="density_on_mmg_notes" id="density_on_mmg"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📝 Mammography Node Description</legend><input type="text" name="mammography_node_description_notes" id="mammography_node_description"> </div></div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📏 Mammography Node Size</legend><input type="text" name="mammography_node_size_notes" id="mammography_node_size"> 
</div>
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📐 Mammography Node Size Unit</legend><input type="text" name="mammography_node_size_unit_notes" id="mammography_node_size_unit"> 
</div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔢 Mammography BIRADS</legend><input type="text" name="mammography_birad_notes" id="mammography_birad"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🖼️ Mammography Impression</legend><input type="text" name="mammography_impression_notes" id="mammography_impression"> 
    </div>
</div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔍 Sonography Status</legend><input type="text" name="sonography_status_notes" id="sonography_status"> </div>
</div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📆 Sonography Date</legend><input type="date" name="sono_date_notes" id="sono_date"> 
</div>
<div class="form-section measurement-card">
        <legend>🫁 Sonography Breast</legend><input type="text" name="sono_breast_notes" id="sono_breast"> 
</div></div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🧱 Sonography Mass</legend><input type="text" name="sono_mass_notes" id="sono_mass"> 
</div>
<div class="form-section measurement-card">
        <legend>🔢 Sonography Mass Number</legend><input type="text" name="sono_mass_number_notes" id="sono_mass_number"> 
</div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📍 Sonography Mass Location 1</legend><input type="text" name="sono_mass_location_1_notes" id="sono_mass_location_1"> 
    </div>
    <div class="input-legend-pair">
        <legend>📍 Sonography Mass Location 2</legend><input type="text" name="sono_mass_location_2_notes" id="sono_mass_location_2"> 
    </div>
    <div class="input-legend-pair">
        <legend>🕒 Sonography Mass Clock 1</legend><input type="text" name="sono_mass_clock_1_notes" id="sono_mass_clock_1"> 
    </div>
    <div class="input-legend-pair">
        <legend>🕒 Sonography Mass Clock 2</legend><input type="text" name="sono_mass_clock_2_notes" id="sono_mass_clock_2"> 
    </div>
    <div class="input-legend-pair">
        <legend>🌀 Sono Mass Shape</legend><input type="text" name="sono_mass_shape" id="sono_mass_shape"> </div>
    <div class="input-legend-pair">
        <legend>✂️ Sono Mass Margin</legend><input type="text" name="sono_mass_margin" id="sono_mass_margin"> 
    </div>
    <div class="input-legend-pair">
        <legend>🎯 Sono Mass Echo</legend><input type="text" name="sono_mass_echo" id="sono_mass_echo"> </div></div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
         <legend>📏 Sono Mass Size</legend><input type="text" name="sono_mass_size" id="sono_mass_size"> 
</div>
<div class="form-section measurement-card">
        <legend>📐 Sono Mass Size Unit</legend><input type="text" name="sono_mass_size_unit" id="sono_mass_size_unit"> 
</div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🪨 Sono Calc</legend><input type="text" name="sono_calc" id="sono_calc"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Sono Calc Type</legend><input type="text" name="sono_calc_type" id="sono_calc_type"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>💉 Sono Vascularity</legend><input type="text" name="sono_vascularity" id="sono_vascularity"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📋 Sono BIRADS</legend><input type="text" name="sono_birad" id="sono_birad"> 
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧾 Sono Node Description</legend>
        <textarea placeholder="Enter here" type="text" name="sono_node_description" id="sono_node_description"></textarea></div>
</div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📏 Sono Node Size</legend><input type="text" name="sono_node_size" id="sono_node_size">
</div>
<div class="form-section measurement-card">
        <legend>📐 Sono Node Size Unit</legend><input type="text" name="sono_node_size_unit" id="sono_node_size_unit">
</div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📝 Sono Impression</legend><input type="text" name="sono_impression" id="sono_impression"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>💻 CEM</legend><input type="text" name="cem" id="cem"> 
    </div>
</div>
 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>✅ Diagnostic CEM Yes/No</legend><input type="text" name="diagnostic_cem_yes_no" id="diagnostic_cem_yes_no" list="y/n_datalist">
        <datalist id="y/n_datalist">
        <option value="Yes">
        <option value="No">
    </datalist> 
</div>
<div class="form-section measurement-card">
        <legend>🔁 Post NAST CEM Yes/No</legend><input type="text" name="post_nast_cem_yes_no" id="post_nast_cem_yes_no" list="y/n_datalist">
        <datalist id="y/n_datalist">
        <option value="Yes">
        <option value="No">
    </datalist> 
</div></div>
<div id="Section" class="form-section">
    <h1 style="text-align: center; font-family: 'Georgia', serif;">CEM</h1>
    <div class="input-legend-pair">
        <legend>📅 CEM Date</legend><input type="date" name="cem_date" id="cem_date"> 
    </div>
    <div class="input-legend-pair">
        <legend>📍 CEM Place</legend><input type="text" name="cem_place" id="cem_place"> 
    </div>
    <div class="input-legend-pair">
        <legend>📖 CEM Indication</legend><input type="text" name="cem_indication" id="cem_indication"> 
    </div>
    <div class="input-legend-pair">
        <legend>🧍‍♀️ CEM Breast</legend><input type="text" name="cem_breast" id="cem_breast"></div>
    <div class="input-legend-pair">
        <legend>🔢 CEM Mass Number:</legend><input type="text" name="cem_mass_number" id="cem_mass_number"> 
    </div>
    <div class="input-legend-pair">
        <legend>📌 CEM Mass Location 1:</legend><input type="text" name="cem_mass_location_1" id="cem_mass_location_1"> 
    </div>
    <div class="input-legend-pair">
        <legend>📌 CEM Mass Location 2:</legend><input type="text" name="cem_mass_location_2" id="cem_mass_location_2"> 
    </div>
    <div class="input-legend-pair">
        <legend>🕐 CEM Mass Clock 1:</legend><input type="text" name="cem_mass_clock_1" id="cem_mass_clock_1"> 
    </div>
    <div class="input-legend-pair">
        <legend>🕐 CEM Mass Clock 2:</legend><input type="text" name="cem_mass_clock_2" id="cem_mass_clock_2"> 
    </div>
    <div class="input-legend-pair">
        <legend>🔷 CEM Mass Shape:</legend><input type="text" name="cem_mass_shape" id="cem_mass_shape">
    </div>
<div class="measurement-container">
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>🟧 CEM Mass Margin:</legend><input type="text" name="cem_mass_margin" id="cem_mass_margin">
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📏 CEM Mass Nipple (cm):</legend><input type="text" name="cem_mass_nipple_cm" id="cem_mass_nipple_cm">
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📐 CEM Mass Size:</legend><input type="text" name="cem_mass_size" id="cem_mass_size">
  </div>
</div>
<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📏 CEM Mass Size Unit:</legend><input type="text" name="cem_mass_size_unit" id="cem_mass_size_unit">
</div>
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
         <legend>🔢 CEM Calcification Number:</legend><input type="text" name="cem_calcification_number" id="cem_calcification_number">
</div></div>
    <div class="input-legend-pair">
        <legend>📍 CEM Calcification Location:</legend><input type="text" name="cem_calcification_location" id="cem_calcification_location">
    </div>
    <div class="input-legend-pair">
        <legend>🔬 CEM Calcification Type:</legend><input type="text" name="cem_calcification_type" id="cem_calcification_type">
    </div>
    <div class="input-legend-pair">
        <legend>📝 CEM Calcification Comments:</legend>
        <textarea placeholder="Enter here" type="text" name="cem_calcification_comments" id="cem_calcification_comments"></textarea>
    </div><br>
    <div class="input-legend-pair">
        <legend>🧴 CEM Skin Involvement:</legend><input type="text" name="cem_skin_involvement" id="cem_skin_involvement">
    </div><br>
    <div class="input-legend-pair">
        <legend>📌 CEM Node Description:</legend>
        <textarea placeholder="Enter here" type="text"  name="cem_node_description" id="cem_node_description"></textarea>
    </div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📐 CEM Node Size:</legend><input type="text" name="cem_node_size" id="cem_node_size">
</div>
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📏 CEM Node Size Unit:</legend><input type="text" name="cem_node_size_unit" id="cem_node_size_unit">
</div></div>
    <div class="input-legend-pair">
        <legend>🔍 CEM BIRAD:</legend><input type="text" name="cem_birad" id="cem_birad">
    </div>
    <div class="input-legend-pair">
        <legend>💡 CEM Impression:</legend><input type="text" name="cem_impression" id="cem_impression">
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📏 Longest Dimension Pre-NACT:</legend><input type="text" name="longest_dimension_pre_nact" id="longest_dimension_pre_nact">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📐 Longest Dimension Unit:</legend><input type="text" name="longest_dimension_unit" id="longest_dimension_unit">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧭 Radiology Lesion Size From:</legend><input type="text" name="radiology_lesion_size_from" id="radiology_lesion_size_from">
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🖼️ CT:</legend><input type="text" name="ct" id="ct">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧮 Nodal Burden:</legend><input type="text" name="nodal_burden" id="nodal_burden">
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🆔 CN:</legend><input type="text" name="cn_notes" id="cn"> </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🩺 Clinical Stage:</legend><input type="text" name="clinical_stage_notes" id="clinical_stage"> </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔍 Radiological Focality:</legend><input type="text" name="radiological_focality_notes" id="radiological_focality"> </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧭 Pre-Op Wire Localisation:</legend><input type="text" name="pre_op_wire_localisation_yes_no_notes" id="pre_op_wire_localisation_yes_no" list="y/n_datalist">
    <datalist id="y/n_datalist">
        <option value="Yes">
        <option value="No">
    </datalist>
 </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 PET Scan Date:</legend><input type="date" name="pet_scan_date_notes" id="pet_scan_date"> </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📄 PET General Findings:</legend><input type="text" name="pet_general_findings_notes" id="pet_general_findings"> </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧠 PET Impression:</legend>
    <textarea placeholder="Enter here" type="text" name="pet_impression_notes" id="pet_impression"></textarea> </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔁 PET Recurrence (Yes/No):</legend><input type="text" name="pet_recurrence_yes_no_notes" id="pet_recurrence_yes_no" list="y/n_datalist">
    <datalist id="y/n_datalist">
        <option value="Yes">
        <option value="No">
    </datalist>
 </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🦴 PET Distant Metastasis:</legend>
        <textarea placeholder="Enter here" type="text" name="pet_distant_metastasis_notes" id="pet_distant_metastasis"></textarea></div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📝 PET Breast & Nodes Description:</legend>
    <textarea placeholder="Enter here" type="text" name="pet_breast_nodes_description_notes" id="pet_breast_nodes_description"></textarea> </div>
</div>
<div id="Section" class="form-section">
    <h1 style="text-align: center; font-family: 'Georgia', serif;">MRI</h1>
    <div class="input-legend-pair">
        <legend>📊 MRI Status:</legend><input type="text" name="mri_status_notes" id="mri_status"> </div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>📆 Date MRI:</legend><input type="date" name="date_mri_notes" id="date_mri">
</div>
<div class="form-section measurement-card" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
        <legend>🔢 Accession Number MRI:</legend><input type="text" name="accession_number_mri_notes" id="accession_number_mri">
</div></div>

    <div class="input-legend-pair">
        <legend>🧠 MRI Breast:</legend><input type="text" name="mri_breast_notes" id="mri_breast"> </div>
    <div class="input-legend-pair">
        <legend>🧬 Fibroglandular Tissue MRI:</legend><input type="text" name="fibroglandular_tissue_mri_notes" id="fibroglandular_tissue_mri"> </div>
    <div class="input-legend-pair">
        <legend>🌈 Background Parenchymal Enhancement Level MRI:</legend><input type="text" name="background_paranchymal_enhancement_level_mri_notes" id="background_paranchymal_enhancement_level_mri"> </div>
    <div class="input-legend-pair">
        <legend>🧭 Background Parenchymal Enhancement Symmetry MRI:</legend><input type="text" name="background_paranchymal_enhancement_symmetry_mri_notes" id="background_paranchymal_enhancement_symmetry_mri"> </div>
    <div class="input-legend-pair">
        <legend>🎯 Focus MRI:</legend><input type="text" name="focus_mri_notes" id="focus_mri"> </div>
    <div class="input-legend-pair">
        <legend>🧊 Mass MRI:</legend><input type="text" name="mass_mri_notes" id="mass_mri"> </div>
    <div class="input-legend-pair">
        <legend>🔢 Number of Mass MRI:</legend><input type="text" name="number_mass_mri_notes" id="number_mass_mri"> </div>
    <div class="input-legend-pair">
        <legend>📍 Mass Location MRI:</legend><input type="text" name="mass_location_mri_notes" id="mass_location_mri"> </div>
    <div class="input-legend-pair">
        <legend>🔷 Mass Shape MRI:</legend><input type="text" name="mass_shape_mri_notes" id="mass_shape_mri"> </div>
    <div class="input-legend-pair">
        <legend>🔲 Mass Margin MRI:</legend><input type="text" name="mass_margin_mri_notes" id="mass_margin_mri"> </div>
    <div class="input-legend-pair">
        <legend>✨ Mass Internal Enhancement Character MRI:</legend><input type="text" name="mass_internal_enhancement_char_mri_notes" id="mass_internal_enhancement_char_mri"> </div>
    <div class="input-legend-pair">
        <legend>🔽 Associated Feature - Nipple Retraction MRI:</legend><input type="text" name="asso_features_nipple_retraction_mri_notes" id="asso_features_nipple_retraction_mri"> </div>
    <div class="input-legend-pair">
        <legend>🩸 Associated Feature - Nipple Invasion MRI:</legend><input type="text" name="asso_features_nipple_invasion_mri_notes" id="asso_features_nipple_invasion_mri"> </div>
    <div class="input-legend-pair">
        <legend>🧍 Associated Feature - Skin Retraction MRI:</legend><input type="text" name="asso_features_skin_retraction_mri_notes" id="asso_features_skin_retraction_mri"> </div>
    <div class="input-legend-pair">
        <legend>🧴 Associated Feature - Skin Thickening MRI:</legend><input type="text" name="asso_features_skin_thickening_mri_notes" id="asso_features_skin_thickening_mri"> </div>
    <div class="input-legend-pair">
        <legend>🦠 Associated Feature - Axillary Adenopathy MRI:</legend><input type="text" name="asso_features_axillary_adenopathy_mri_notes" id="asso_features_axillary_adenopathy_mri"> </div>
    <div class="input-legend-pair">
        <legend>💪 Associated Feature - Pectoralis Muscle Invasion MRI:</legend><input type="text" name="asso_features_pectoralismuscle_invasion_mri_notes" id="asso_features_pectoralismuscle_invasion_mri"> </div>
    <div class="input-legend-pair">
        <legend>🫁 Asso Features Chestwall Invasion MRI:</legend><input type="text" name="asso_features_chestwall_invasion_mri_notes" id="asso_features_chestwall_invasion_mri"> </div>
    <div class="input-legend-pair">
        <legend🔍 Asso Features Architectural Distortion MRI:</legend><input type="text" name="asso_features_architectural_distortion_mri_notes" id="asso_features_architectural_distortion_mri"> 
    </div>
    <div class="input-legend-pair">
        <legend>🩹 Asso Features Skin Invasion MRI:</legend><input type="text" name="asso_features_skin_invasion_mri_notes" id="asso_features_skin_invasion_mri"> 
    </div>
    <div class="input-legend-pair">
        <legend>🧈 Fat Lesion MRI:</legend><input type="text" name="fat_lesion_mri_notes" id="fat_lesion_mri"> 
    </div>
    <div class="input-legend-pair">
        <legend>⚡ Kinetics Initial MRI:</legend><input type="text" name="kinetics_initial_mri_notes" id="kinetics_initial_mri"> </div>
    <div class="input-legend-pair">
        <legend>🕒 Kinetics Delayed MRI:</legend><input type="text" name="kinetics_delayed_mri_notes" id="kinetics_delayed_mri"> </div>
    <div class="input-legend-pair">
        <legend>🫥 Non Enhanced Features MRI:</legend><input type="text" name="non_enhanced_features_mri_notes" id="non_enhanced_features_mri"> </div>
    <div class="input-legend-pair">
        <legend>🦾 Implant MRI:</legend><input type="text" name="implant_mri_notes" id="implant_mri"> </div>
    <div class="input-legend-pair">
        <legend>🧠 Lesion MRI:</legend><input type="text" name="lesion_mri_notes" id="lesion_mri"> </div>
    <div class="input-legend-pair">
        <legend>📍 Lesion Location MRI:</legend><input type="text" name="lesion_location_mri_notes" id="lesion_location_mri"> </div>
    <div class="input-legend-pair">
        <legend>📏 Lesion Depth MRI:</legend><input type="text" name="lesion_depth_mri_notes" id="lesion_depth_mri"> 
    </div>
<div class="measurement-container">
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>📐 Lesion Size MRI:</legend><input type="text" name="lesion_size_mri_notes" id="lesion_size_mri"> 
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
    <legend>↔️ Distance from Skin MRI:</legend><input type="text" name="distancefromskin_mri_notes" id="distancefromskin_mri">
  </div>
  <div class="measurement-box" style="background: #0cdefa;
background: linear-gradient(5deg, rgba(12, 222, 250, 0.7) 16%, rgba(2, 136, 163, 0.69) 100%);">
     <legend>💪 Distance from Pect Major MRI:</legend><input type="text" name="distancefrompectmaj_mri_notes" id="distancefrompectmaj_mri"> 
  </div>
</div>
<div class="input-legend-pair">
        <legend>📋 MRI BIRAD:</legend><input type="text" name="mri_birad_notes" id="mri_birad"> 
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🖼️ Radiology Workup Mammogram:</legend><input type="text" name="radiology_workup_mammogram_notes" id="radiology_workup_mammogram"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔍 Radiology Workup USG:</legend><input type="text" name="radiology_workup_usg_notes" id="radiology_workup_usg"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🎨 Radiology Workup CESM:</legend><input type="text" name="radiology_workup_cesm_notes" id="radiology_workup_cesm"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Radiology Workup PET CT:</legend><input type="text" name="radiology_workup_petct_notes" id="radiology_workup_petct"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧲 Radiology Workup MRI:</legend><input type="text" name="radiology_workup_mri_notes" id="radiology_workup_mri"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧾 Radiology Workup CT Scan:</legend><input type="text" name="radiology_workup_ctscan_notes" id="radiology_workup_ctscan"> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📎 Radiology Workup Other:</legend>
        <textarea placeholder="Enter here" type="text" name="radiology_workup_other_notes" id="radiology_workup_other"></textarea>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🗨️ Radiology Workup Comments:</legend>
        <textarea placeholder="Enter here" type="text" name="radiology_workup_comments_notes" id="radiology_workup_comments"></textarea>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📝 Comments:</legend>
        <textarea placeholder="Enter here" type="text" name="comments_notes" id="comments"></textarea>
    </div>
</div>    

<!-- Submit Button -->
    <div class="submit-section">
      <button type="submit" class="submit-btn">Submit</button>
    </div>
    </form>
   </div>
    `,
    "Biopsy Histopathology":`
    <form id="surgicalForm" action="#" method="post">
<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🆔 BIOPSY ID</legend>
        <input type="text" name="biopsy_id" id="biopsy_id" placeholder="Enter here">
</div>
<div class="form-section measurement-card">
        <legend>🆔 FOLLOW-UP ID</legend>
        <input type="text" name="follow-up-id" id="followup_id" placeholder="Enter here"></div>

<div class="form-section measurement-card">
        <legend>🧪 SURGERY-ID</legend>
        <input type="text" name="surgery-id" id="surgery_id" placeholder="Enter here">
</div>

<div class="form-section measurement-card">
        <legend>🏷️ PATIENT-ID</legend>
        <input type="text" name="patient-id" id="patient_id" placeholder="Enter here">
</div>

<div class="form-section measurement-card">
        <legend>🗂️ FILE NUMBER</legend>
        <input type="text" name="file-number" id="file_number" placeholder="Enter here">
</div>
<div class="form-section measurement-card">
        <legend>📅 SURGERY DATE</legend>
        <input type="date" name="surgery-date" id="surgery_date" placeholder="Enter here">
</div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>👤 Patient Name</legend><input type="text" name="patient-name" id="patient_name" placeholder="Enter Here">
    </div>
</div>

<div class="form-section">
    <h3>📍 Lesion Location</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="lesion_location" name="lesion-location" value="left">Left</label>
        <label><input type="radio" id="lesion_location" name="lesion-location" value="right">Right</label> 
        <label><input type="radio" id="lesion_location" name="lesion-location" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="lesion_location" name="lesion-location" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>📍 Location of Lesion category</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="location_of_lesion_category" name="location-of-lesion-category" value="unilateral">Unilateral</label>
        <label><input type="radio" id="location_of_lesion_category" name="location-of-lesion-category" value="bilateral">Bilateral</label> 
        <label><input type="radio" id="location_of_lesion_category" name="location-of-lesion-category" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="location_of_lesion_category" name="location-of-lesion-category" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🔄 Pre and Post Surgery</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="pre_and_post_surgery_pre" name="pre_and_post_surgery" value="Pre-surgery">Pre-surgery</label>
        <label><input type="radio" id="pre_and_post_surgery_post" name="pre_and_post_surgery" value="Post-surgery">Post-surgery</label>
        <label><input type="radio" id="pre_and_post_surgery_Data Not Available" name="pre_and_post_surgery" value="Data Not Available">Data Not Available</label>
    </div>
</div>

<div class="form-section">
    <h3>📝 Consent Discussed Yes or No</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="consent_discussed_yes" name="consent_discussed_yes_or_no" value="Yes">Yes</label>
        <label><input type="radio" id="consent_discussed_no" name="consent_discussed_yes_or_no" value="No">No</label>
        <label><input type="radio" id="consent_discussed_Data Not Available" name="consent_discussed_yes_or_no" value="Data Not Available">Data Not Available</label>
    </div>
</div>

<div class="form-section">
    <h3>🧪 FNAC Breast Left or Right</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="fnac_breast_left" name="fnac_breast_left_or_right" value="Left">Left</label>
        <label><input type="radio" id="fnac_breast_right" name="fnac_breast_left_or_right" value="Right">Right</label>
        <label><input type="radio" id="fnac_breast_Data Not Available" name="fnac_breast_left_or_right" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="fnac_breast_Not Applicable" name="fnac_breast_left_or_right" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🗓️ FNAC Breast Date</legend>
    <input type="date" name="fnac_breast_date" id="fnac_breast_date">
    </div><br>
<div class="input-legend-pair">
        <legend>🆔 FNAC Slide ID</legend>
    <input type="text" name="fnac_slide_id" id="fnac_slide_id" list="fnac_slide_id_options">
    <datalist id="fnac_slide_id_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>  
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 FNAC Diagnosis</legend>
    <input type="text" name="fnac_diagnosis" id="fnac_diagnosis" list="fnac_diagnosis_list">
    <datalist id="fnac_diagnosis_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <legend>📝 FNAC Diagnosis Comments</legend>
    <input type="text" name="fnac_diagnosis_comments" id="fnac_diagnosis_comments" list="fnac_diagnosis_comments_list">
    <datalist id="fnac_diagnosis_comments_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div class="form-section">
    <legend>🧪 Fnac Impression</legend>
    <input type="text" name="fnac_impression" id="fnac_impression" list="fnac_impression_list">
    <datalist id="fnac_impression_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div class="form-section">
    <h3>🧭 Review Fnac Breast</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_fnac_breast" name="review_fnac_breast" value="Left">Left</label>
        <label><input type="radio" id="review_fnac_breast" name="review_fnac_breast" value="Right">Right</label>
        <label><input type="radio" id="review_fnac_breast" name="review_fnac_breast" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_fnac_breast" name="review_fnac_breast" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📅 Review Fnac Breast Date</legend>
    <input type="text" name="review_fnac_breast_date" id="review_fnac_breast_date" list="review_fnac_breast_date_list">
    <datalist id="review_fnac_breast_date_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>🆔 Review Fnac Slide Id</legend>
    <input type="text" name="review_fnac_slide_id" id="review_fnac_slide_id" list="review_fnac_slide_id_list">
    <datalist id="review_fnac_slide_id_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div></div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Review Fnac Diagnosis</legend>
    <input type="text" name="review_fnac_diagnosis" id="review_fnac_diagnosis" list="review_fnac_diagnosis_list">
    <datalist id="review_fnac_diagnosis_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <legend>💬 Review Fnac Diagnosis Comments</legend>
    <input type="text" name="review_fnac_diagnosis_comments" id="review_fnac_diagnosis_comments" list="review_fnac_diagnosis_comments_list">
    <datalist id="review_fnac_diagnosis_comments_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<!-- ❓ Reason for Biopsy -->
<div class="form-section">
    <h3>❓ Reason For Biopsy</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="reason_for_biopsy" name="reason_for_biopsy" value="Diagnostic">Diagnostic</label>
        <label><input type="radio" id="reason_for_biopsy" name="reason_for_biopsy" value="Recurrence">Recurrence</label>
    </div>
</div>

<div class="form-section">
    <h3>📍 Biopsy Site</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Left Breast">Left Breast</label>
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Right Breast">Right Breast</label>
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Left Axilla">Left Axilla</label>
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Right Axilla">Right Axilla</label>
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="biopsy_site" name="biopsy_site" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Biopsy</legend>
    <input type="date" name="date_of_biopsy" id="date_of_biopsy">
    </div>
</div>

<div class="form-section">
    <h3>🧪 Biopsy Type</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="biopsy_type" name="biopsy_type" value="Trucut">Trucut</label>
        <label><input type="radio" id="biopsy_type" name="biopsy_type" value="VABB">VABB</label>
        <label><input type="radio" id="biopsy_type" name="biopsy_type" value="Excision Biopsy">Excision Biopsy</label>
        <label><input type="radio" id="biopsy_type" name="biopsy_type" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="biopsy_type" name="biopsy_type" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<!-- 🧬 Biopsy Diagnosis -->
<div class="form-section">
    <legend>🧬 Biopsy Diagnosis</legend>
    <input type="text" name="biopsy_diagnosis" id="biopsy_diagnosis" list="biopsy_diagnosis_options">
    <datalist id="biopsy_diagnosis_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<!-- 📝 Biopsy Diagnosis Comments -->
<div class="form-section">
    <legend>📝 Biopsy Diagnosis Comments</legend>
    <input type="text" name="biopsy_diagnosis_comments" id="biopsy_diagnosis_comments" list="biopsy_diagnosis_comments_options">
    <datalist id="biopsy_diagnosis_comments_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div class="form-section">
    <legend>🧾 Biopsy Impression</legend>
    <input type="text" name="biopsy_impression" id="biopsy_impression" list="biopsy_impression_options">
    <datalist id="biopsy_impression_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<!-- 🧫 Diagnosis Based On FNAC/BX/SX etc -->
<div class="form-section">
    <h3>🧫 Diagnosis Based On FNAC/BX/SX</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="diagnosis_based_on_fnac_bx_sx_etc" name="diagnosis_based_on_fnac_bx_sx_etc" value="FNAC">FNAC</label>
        <label><input type="radio" id="diagnosis_based_on_fnac_bx_sx_etc" name="diagnosis_based_on_fnac_bx_sx_etc" value="Biopsy">Biopsy</label>
        <label><input type="radio" id="diagnosis_based_on_fnac_bx_sx_etc" name="diagnosis_based_on_fnac_bx_sx_etc" value="Surgery">Surgery</label>
        <label><input type="radio" id="diagnosis_based_on_fnac_bx_sx_etc" name="diagnosis_based_on_fnac_bx_sx_etc" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="diagnosis_based_on_fnac_bx_sx_etc" name="diagnosis_based_on_fnac_bx_sx_etc" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧾 Tumor Biopsy Diagnosis Grade</legend>
    <input type="text" name="tumor_biopsy_diagnosis_grade" id="tumor_biopsy_diagnosis_grade" list="tumor_biopsy_diagnosis_grade_options">
    <datalist id="tumor_biopsy_diagnosis_grade_options">
        <option value="Grade 1">
        <option value="Grade 2">
        <option value="Grade 3">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
<div class="input-legend-pair">
        <legend>🧮 Tumor Biopsy Nottingham Grade</legend>
    <input type="text" name="tumor_biopsy_nottingham_grade" id="tumor_biopsy_nottingham_grade" list="tumor_biopsy_nottingham_grade_options">
    <datalist id="tumor_biopsy_nottingham_grade_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧵 Lymphovascular Invasion or Emboli Biopsy</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" name="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" value="Seen">Seen</label>
        <label><input type="radio" id="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" name="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" value="Not seen">Not seen</label>
        <label><input type="radio" id="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" name="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" name="lymphovascular_invasion_or_emboli_biopsy_seen_or_not_seen" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<!-- 🔬 DCIS Biopsy Seen or Not Seen -->
<div class="form-section">
    <h3>🔬 DCIS Biopsy </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="dcis_biopsy_seen_or_not_seen" name="dcis_biopsy_seen_or_not_seen" value="Seen">Seen</label>
        <label><input type="radio" id="dcis_biopsy_seen_or_not_seen" name="dcis_biopsy_seen_or_not_seen" value="Not seen">Not seen</label>
        <label><input type="radio" id="dcis_biopsy_seen_or_not_seen" name="dcis_biopsy_seen_or_not_seen" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="dcis_biopsy_seen_or_not_seen" name="dcis_biopsy_seen_or_not_seen" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div class="form-section">
    <h3>🧪 Tils Mentioned Yes Or No Comments</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tils_mentioned_yes_or_no_comments" name="tils_mentioned_yes_or_no_comments" value="Yes">Yes</label>
        <label><input type="radio" id="tils_mentioned_yes_or_no_comments" name="tils_mentioned_yes_or_no_comments" value="No">No</label>
        <label><input type="radio" id="tils_mentioned_yes_or_no_comments" name="tils_mentioned_yes_or_no_comments" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="tils_mentioned_yes_or_no_comments" name="tils_mentioned_yes_or_no_comments" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📊 Tils Score Percent</legend>
    <input type="text" name="tils_score_percent" id="tils_score_percent" list="tils_score_percent_list">
    <datalist id="tils_score_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧬 Tumor Biopsy ER</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_biopsy_er" name="tumor_biopsy_er" value="Positive">Positive</label>
        <label><input type="radio" id="tumor_biopsy_er" name="tumor_biopsy_er" value="Negative">Negative</label>
        <label><input type="radio" id="tumor_biopsy_er" name="tumor_biopsy_er" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="tumor_biopsy_er" name="tumor_biopsy_er" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>📈 Tumor Biopsy ER Percent</legend>
    <input type="text" name="tumor_biopsy_er_percent" id="tumor_biopsy_er_percent" list="tumor_biopsy_er_percent_list">
    <datalist id="tumor_biopsy_er_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧬 Tumor Biopsy PR</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_biopsy_pr" name="tumor_biopsy_pr" value="Positive">Positive</label>
        <label><input type="radio" id="tumor_biopsy_pr" name="tumor_biopsy_pr" value="Negative">Negative</label>
        <label><input type="radio" id="tumor_biopsy_pr" name="tumor_biopsy_pr" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="tumor_biopsy_pr" name="tumor_biopsy_pr" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
       <legend>📈 Tumor Biopsy PR Percent</legend>
    <input type="text" name="tumor_biopsy_pr_percent" id="tumor_biopsy_pr_percent" list="tumor_biopsy_pr_percent_list">
    <datalist id="tumor_biopsy_pr_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧬 Tumor Biopsy HER2</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_biopsy_her2" name="tumor_biopsy_her2" value="Positive">Positive</label>
        <label><input type="radio" id="tumor_biopsy_her2" name="tumor_biopsy_her2" value="Negative">Negative</label>
        <label><input type="radio" id="tumor_biopsy_her2" name="tumor_biopsy_her2" value="Equivocal">Equivocal</label>
        <label><input type="radio" id="tumor_biopsy_her2" name="tumor_biopsy_her2" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="tumor_biopsy_her2" name="tumor_biopsy_her2" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>🎯 Tumor Biopsy HER2 Grade</legend>
    <input type="text" name="tumor_biopsy_her2_grade" id="tumor_biopsy_her2_grade" list="tumor_biopsy_her2_grade_list">
    <datalist id="tumor_biopsy_her2_grade_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧪 Tumor Biopsy FISH</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_biopsy_fish" name="tumor_biopsy_fish" value="Positive">Positive</label>
        <label><input type="radio" id="tumor_biopsy_fish" name="tumor_biopsy_fish" value="Negative">Negative</label>
        <label><input type="radio" id="tumor_biopsy_fish" name="tumor_biopsy_fish" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="tumor_biopsy_fish" name="tumor_biopsy_fish" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>🧪 HER2 FISH CEP17 ERBB2 Ratio</legend>
    <input type="text" name="her2_fish_cep17_erbb2_ratio" id="her2_fish_cep17_erbb2_ratio" list="her2_fish_cep17_erbb2_ratio_list">
    <datalist id="her2_fish_cep17_erbb2_ratio_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div><br>
    <div class="input-legend-pair">
        <legend>🧪 Tumor Biopsy Ki67 Percent</legend>
    <input type="text" name="tumor_biopsy_ki67_percent" id="tumor_biopsy_ki67_percent" list="ki67_options">
    <datalist id="ki67_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧬 Tumor Subtype Based On Biopsy</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_subtype_based_on_biopsy" name="tumor_subtype_based_on_biopsy" value="ER/PR">ER/PR</label>
        <label><input type="radio" id="tumor_subtype_based_on_biopsy" name="tumor_subtype_based_on_biopsy" value="ER/PR/HER2">ER/PR/HER2</label> 
        <label><input type="radio" id="tumor_subtype_based_on_biopsy" name="tumor_subtype_based_on_biopsy" value="HER2">HER2</label> 
        <label><input type="radio" id="tumor_subtype_based_on_biopsy" name="tumor_subtype_based_on_biopsy" value="TNBC">TNBC</label> 
        <label><input type="radio" id="tumor_subtype_based_on_biopsy" name="tumor_subtype_based_on_biopsy" value="Data Not Available">Data Not Available</label> 
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
       <legend>📅 Node Biopsy Date</legend>
    <input type="date" name="node_biopsy_date" id="node_biopsy_date">
    </div>
</div>

<div class="form-section">
    <h3>🧫 Node Biopsy Type</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_biopsy_type" name="node_biopsy_type" value="Trucut">Trucut</label>
        <label><input type="radio" id="node_biopsy_type" name="node_biopsy_type" value="VABB">VABB</label> 
        <label><input type="radio" id="node_biopsy_type" name="node_biopsy_type" value="Excision Biopsy">Excision Biopsy</label> 
        <label><input type="radio" id="node_biopsy_type" name="node_biopsy_type" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="node_biopsy_type" name="node_biopsy_type" value="Not Applicable">Not Applicable</label> 
    </div>
</div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Node Biopsy Diagnosis</legend>
    <input type="text" name="node_biopsy_diagnosis" id="node_biopsy_diagnosis" list="node_biopsy_diag_options">
    <datalist id="node_biopsy_diag_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div><br>
    <legend>📝 Node Biopsy Comments</legend>
    <input type="text" name="node_biopsy_comments" id="node_biopsy_comments" list="node_biopsy_comments_options">
    <datalist id="node_biopsy_comments_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
         <legend>🏷️ Node Biopsy Tumor Grade</legend>
    <input type="text" name="node_biopsy_tumor_grade" id="node_biopsy_tumor_grade" list="node_biopsy_grade_options">
    <datalist id="node_biopsy_grade_options">
        <option value="Grade 1">
        <option value="Grade 2">
        <option value="Grade 3">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div></div>
<div class="form-section">
    <h3>🧪 Node Biopsy ER</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_biopsy_er" name="node_biopsy_er" value="Positive">Positive</label>
        <label><input type="radio" id="node_biopsy_er" name="node_biopsy_er" value="Negative">Negative</label> 
        <label><input type="radio" id="node_biopsy_er" name="node_biopsy_er" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="node_biopsy_er" name="node_biopsy_er" value="Not Applicable">Not Applicable</label> 
    </div><br>
    <div class="input-legend-pair">
        <legend>📊 Node Biopsy ER Percent</legend>
    <input type="text" name="node_biopsy_er_percent" id="node_biopsy_er_percent" list="er_percent_options">
    <datalist id="er_percent_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🧪 Node Biopsy PR</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_biopsy_pr" name="node_biopsy_pr" value="Positive">Positive</label>
        <label><input type="radio" id="node_biopsy_pr" name="node_biopsy_pr" value="Negative">Negative</label> 
        <label><input type="radio" id="node_biopsy_pr" name="node_biopsy_pr" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="node_biopsy_pr" name="node_biopsy_pr" value="Not Applicable">Not Applicable</label> 
    </div><br>
    <div class="input-legend-pair">
        <legend>Node Biopsy PR Percent</legend>
    <input type="text" name="node_biopsy_pr_percent" id="node_biopsy_pr_percent" list="pr_percent_options">
    <datalist id="pr_percent_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🧬 Node Biopsy HER2</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_biopsy_her2" name="node_biopsy_her2" value="Positive">Positive</label>
        <label><input type="radio" id="node_biopsy_her2" name="node_biopsy_her2" value="Negative">Negative</label> 
        <label><input type="radio" id="node_biopsy_her2" name="node_biopsy_her2" value="Equivocal">Equivocal</label> 
        <label><input type="radio" id="node_biopsy_her2" name="node_biopsy_her2" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="node_biopsy_her2" name="node_biopsy_her2" value="Not Applicable">Not Applicable</label> 
    </div><br>
    <div class="input-legend-pair">
        <legend>Node Biopsy HER2 Grade</legend>
    <input type="text" name="node_biopsy_her2_grade" id="node_biopsy_her2_grade" list="her2_grade_options">
    <datalist id="her2_grade_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>  
<div class="form-section">
    <h3>🧪 Node Biopsy FISH</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_biopsy_fish" name="node_biopsy_fish" value="Positive">Positive</label>
        <label><input type="radio" id="node_biopsy_fish" name="node_biopsy_fish" value="Negative">Negative</label> 
        <label><input type="radio" id="node_biopsy_fish" name="node_biopsy_fish" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="node_biopsy_fish" name="node_biopsy_fish" value="Not Applicable">Not Applicable</label> 
    </div><br>
    <div class="input-legend-pair">
        <legend>Node Biopsy Ki67</legend>
    <input type="text" name="node_biopsy_ki67" id="node_biopsy_ki67" list="ki67_options">
    <datalist id="ki67_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div></div>  
<div class="form-section">
    <h3>🧪 Lymph Node Biopsy FNAC</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="lymph_node_biopsy_fnac" name="lymph_node_biopsy_fnac" value="Yes">Yes</label>
        <label><input type="radio" id="lymph_node_biopsy_fnac" name="lymph_node_biopsy_fnac" value="No">No</label> 
        <label><input type="radio" id="lymph_node_biopsy_fnac" name="lymph_node_biopsy_fnac" value="Data Not Available">Data Not Available</label> 
    </div>
</div>  

<!-- 🧫 Lymph Node Biopsy FNAC Diagnosis -->
<div class="form-section">
    <legend>🧫 Lymph Node Biopsy FNAC Diagnosis</legend>
    <input type="text" name="lymph_node_biopsy_fnac_diagnosis" id="lymph_node_biopsy_fnac_diagnosis" list="fnac_diag_options">
    <datalist id="fnac_diag_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div>
<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📅Date of Review Biopsy Path</legend>
    <input type="date" name="date_of_review_biopsy_path" id="date_of_review_biopsy_path">
</div>
<div class="form-section measurement-card">
        <legend>🧬 Tumor Review Biopsy Diagnosis Grade</legend>
    <input type="text" name="tumor_review_biopsy_diagnosis_grade" id="tumor_review_biopsy_diagnosis_grade" list="tumor_grade_options">
    <datalist id="tumor_grade_options">
        <option value="Grade 1">
        <option value="Grade 2">
        <option value="Grade 3">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div></div>
<div class="form-section">
    <h3>🧫 LVI or Emboli Review Bx </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="lvi_or_emboli_review_bx_seen_or_not_seen" name="lvi_or_emboli_review_bx_seen_or_not_seen" value="Seen">Seen</label>
        <label><input type="radio" id="lvi_or_emboli_review_bx_seen_or_not_seen" name="lvi_or_emboli_review_bx_seen_or_not_seen" value="Not seen">Not seen</label> 
        <label><input type="radio" id="lvi_or_emboli_review_bx_seen_or_not_seen" name="lvi_or_emboli_review_bx_seen_or_not_seen" value="Data Not Available">Data Not Available</label> 
        <label><input type="radio" id="lvi_or_emboli_review_bx_seen_or_not_seen" name="lvi_or_emboli_review_bx_seen_or_not_seen" value="Not Applicable">Not Applicable</label> </div></div>
<div class="form-section">
    <h3>👁️ DCIS Review Biopsy </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="dcis_review_biopsy_seen_or_not_seen" name="dcis_review_biopsy_seen_or_not_seen" value="Seen">Seen</label>
        <label><input type="radio" id="dcis_review_biopsy_seen_or_not_seen" name="dcis_review_biopsy_seen_or_not_seen" value="Not seen">Not seen</label>
        <label><input type="radio" id="dcis_review_biopsy_seen_or_not_seen" name="dcis_review_biopsy_seen_or_not_seen" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="dcis_review_biopsy_seen_or_not_seen" name="dcis_review_biopsy_seen_or_not_seen" value="Not Applicable">Not Applicable</label></div></div>
<div class="form-section">
    <h3>🧪 Review Biopsy TILs Mentioned Yes Or No Comments</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_tils_mentioned_yes_or_no_comments" name="review_biopsy_tils_mentioned_yes_or_no_comments" value="Yes">Yes</label>
        <label><input type="radio" id="review_biopsy_tils_mentioned_yes_or_no_comments" name="review_biopsy_tils_mentioned_yes_or_no_comments" value="No">No</label>
        <label><input type="radio" id="review_biopsy_tils_mentioned_yes_or_no_comments" name="review_biopsy_tils_mentioned_yes_or_no_comments" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_biopsy_tils_mentioned_yes_or_no_comments" name="review_biopsy_tils_mentioned_yes_or_no_comments" value="Not Applicable">Not Applicable</label></div></div>
<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📊 Review Biopsy TILs Score</legend>
    <input type="text" name="review_biopsy_tils_score" id="review_biopsy_tils_score" list="review_biopsy_tils_score_list">
    <datalist id="review_biopsy_tils_score_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div></div>
<div class="form-section">
    <h3>🧬 Review Biopsy Path ER</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_path_er" name="review_biopsy_path_er" value="Positive">Positive</label>
        <label><input type="radio" id="review_biopsy_path_er" name="review_biopsy_path_er" value="Negative">Negative</label>
        <label><input type="radio" id="review_biopsy_path_er" name="review_biopsy_path_er" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_biopsy_path_er" name="review_biopsy_path_er" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>📈 Review Biopsy Path ER Percent</legend>
    <input type="text" name="review_biopsy_path_er_percent" id="review_biopsy_path_er_percent" list="review_biopsy_path_er_percent_list">
    <datalist id="review_biopsy_path_er_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🧬 Review Biopsy Path PR</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_path_pr" name="review_biopsy_path_pr" value="Positive">Positive</label>
        <label><input type="radio" id="review_biopsy_path_pr" name="review_biopsy_path_pr" value="Negative">Negative</label>
        <label><input type="radio" id="review_biopsy_path_pr" name="review_biopsy_path_pr" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_biopsy_path_pr" name="review_biopsy_path_pr" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>📈 Review Biopsy Path PR Percent</legend>
    <input type="text" name="review_biopsy_path_pr_percent" id="review_biopsy_path_pr_percent" list="review_biopsy_path_pr_percent_list">
    <datalist id="review_biopsy_path_pr_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🔬 Review Biopsy Path HER2</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_path_her2" name="review_biopsy_path_her2" value="Positive">Positive</label>
        <label><input type="radio" id="review_biopsy_path_her2" name="review_biopsy_path_her2" value="Negative">Negative</label>
        <label><input type="radio" id="review_biopsy_path_her2" name="review_biopsy_path_her2" value="Equivocal">Equivocal</label>
        <label><input type="radio" id="review_biopsy_path_her2" name="review_biopsy_path_her2" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_biopsy_path_her2" name="review_biopsy_path_her2" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>📊 Review Biopsy Path HER2 Grade</legend>
    <input type="text" name="review_biopsy_path_her2_grade" id="review_biopsy_path_her2_grade" list="review_biopsy_path_her2_grade_list">
    <datalist id="review_biopsy_path_her2_grade_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🧫 Review Biopsy Path FISH</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_path_fish" name="review_biopsy_path_fish" value="Positive">Positive</label>
        <label><input type="radio" id="review_biopsy_path_fish" name="review_biopsy_path_fish" value="Negative">Negative</label>
        <label><input type="radio" id="review_biopsy_path_fish" name="review_biopsy_path_fish" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_biopsy_path_fish" name="review_biopsy_path_fish" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div class="input-legend-pair">
        <legend>🧪 Review Biopsy Path Ki67 Percent</legend>
    <input type="text" name="review_biopsy_path_ki67_percent" id="review_biopsy_path_ki67_percent" list="review_biopsy_path_ki67_percent_options">
    <datalist id="review_biopsy_path_ki67_percent_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
<div class="form-section">
    <h3>🧬 Review Biopsy Tumor Subtype</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_biopsy_tumor_subtype_1" name="review_biopsy_tumor_subtype" value="ER/PR"> ER/PR</label>
        <label><input type="radio" id="review_biopsy_tumor_subtype_2" name="review_biopsy_tumor_subtype" value="ER/PR/HER2"> ER/PR/HER2</label>
        <label><input type="radio" id="review_biopsy_tumor_subtype_3" name="review_biopsy_tumor_subtype" value="HER2"> HER2</label>
        <label><input type="radio" id="review_biopsy_tumor_subtype_4" name="review_biopsy_tumor_subtype" value="TNBC"> TNBC</label>
        <label><input type="radio" id="review_biopsy_tumor_subtype_5" name="review_biopsy_tumor_subtype" value="Data Not Available"> Data Not Available</label>
    </div>
</div>

<div class="form-section">
    <h3>💊 NACT NAHT</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nact_naht_yes_or_no_1" name="nact_naht_yes_or_no" value="Yes"> Yes</label>
        <label><input type="radio" id="nact_naht_yes_or_no_2" name="nact_naht_yes_or_no" value="No"> No</label>
        <label><input type="radio" id="nact_naht_yes_or_no_3" name="nact_naht_yes_or_no" value="Data Not Available"> Data Not Available</label>
        <label><input type="radio" id="nact_naht_yes_or_no_4" name="nact_naht_yes_or_no" value="Not Applicable"> Not Applicable</label>
    </div>
</div>
<div class="form-section">
    <legend>🗒️Comments</legend>
    <input type="text" name="comments" id="comments">
</div>

<div class="form-section">
    <legend>🗒️ Case Summ Biopsy Comments</legend>
    <input type="text" name="case_summ_biopsy_comments" id="case_summ_biopsy_comments">
</div>
</form>
    `,
    "Biobank": " ",
    "NAST": `
    <form id="nastForm" onsubmit="search_nast(event)">
    <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
    <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
 <div class="form-section">
  <legend>Surgery Date</legend>
  <input type="date" name="surgery_date" id="surgery_date" >
</div>

<div class="form-section">
  <legend>Lesion Location</legend>
  <input type="text" name="lesion_location" id="lesion_location" list="lesion_location_list">
  <datalist id="lesion_location_list">
    <option value="Left">
    <option value="Right">
  </datalist>
</div>

<div class="form-section">
  <legend>Hospital</legend>
  <input type="text" name="hospital" id="hospital" list="hospital_list">
  <datalist id="hospital_list">
    <option value="Jehangir Hospital">
    <option value="Ruby Hall Clinic">
    <option value="PCCM">
    <option value="Others">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Age</legend>
  <input type="text" name="age" id="age" list="age_list">
  <datalist id="age_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Gender</legend>
  <input type="text" name="gender" id="gender" list="gender_list">
  <datalist id="gender_list">
    <option value="Female">
    <option value="Male">
  </datalist>
</div>

<div class="form-section">
  <legend>Diagnosis</legend>
  <input type="text" name="diagnosis" id="diagnosis" list="diagnosis_list">
  <datalist id="diagnosis_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NAST Yes No</legend>
  <input type="text" name="NAST_Yes_No" id="NAST_Yes_No" list="NAST_Yes_No_list">
  <datalist id="NAST_Yes_No_list">
    <option value="Yes">
    <option value="No">
  </datalist>
</div>

<div class="form-section">
  <legend>Type Of NAST</legend>
  <input type="text" name="Type_of_NAST" id="Type_of_NAST" list="Type_of_NAST_list">
  <datalist id="Type_of_NAST_list">
    <option value="Yes">
    <option value="No">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Status</legend>
  <input type="text" name="NACT_Status" id="NACT_Status" list="NACT_Status_list">
  <datalist id="NACT_Status_list">
    <option value="Yes">
    <option value="No">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Place</legend>
  <input type="text" name="NACT_Place" id="NACT_Place" list="NACT_Place_list">
  <datalist id="NACT_Place_list">
    <option value="PCCM">
    <option value="JH">
    <option value="Ruby Hall Clinic">
    <option value="Oyster and Pearl">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Detail</legend>
  <input type="text" name="NACT_Detail" id="NACT_Detail" list="NACT_Detail_list">
  <datalist id="NACT_Detail_list">
    <option value="Data Not Available">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Plan</legend>
  <input type="text" name="NACT_Plan" id="NACT_Plan" list="NACT_Plan_list">
  <datalist id="NACT_Plan_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT NAHT Start Date</legend>
  <input type="date" name="NACT_NAHT_Start_Date" id="NACT_NAHT_Start_Date" >
</div>

<div class="form-section">
  <legend>NACT Patient Weight</legend>
  <input type="text" name="NACT_Patient_Weight" id="NACT_Patient_Weight" list="NACT_Patient_Weight_list">
  <datalist id="NACT_Patient_Weight_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Drugs Adminstered</legend>
  <input type="text" name="NACT_Drugs_Adminstered" id="NACT_Drugs_Adminstered" list="NACT_Drugs_Adminstered_list">
  <datalist id="NACT_Drugs_Adminstered_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Number Cycles</legend>
  <input type="text" name="NACT_Number_Cycles" id="NACT_Number_Cycles" list="NACT_Number_Cycles_list">
  <datalist id="NACT_Number_Cycles_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Cycle Weekly Frequency</legend>
  <input type="text" name="NACT_Cycle_Weekly_Frequency" id="NACT_Cycle_Weekly_Frequency" list="NACT_Cycle_Weekly_Frequency_list">
  <datalist id="NACT_Cycle_Weekly_Frequency_list">
    <option value="Weekly">
    <option value="2 weekly(15 days)">
    <option value="3 weekly(21 days)">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Drug Total Dose</legend>
  <input type="text" name="NACT_Drug_Total_Dose" id="NACT_Drug_Total_Dose" list="NACT_Drug_Total_Dose_list">
  <datalist id="NACT_Drug_Total_Dose_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Drug Unit</legend>
  <input type="text" name="NACT_Drug_Unit" id="NACT_Drug_Unit" list="NACT_Drug_Unit_list">
  <datalist id="NACT_Drug_Unit_list">
    <option value="mg">
    <option value="gm">
  </datalist>
</div>

<div class="form-section">
  <legend>Toxicity Type</legend>
  <input type="text" name="Toxicity_Type" id="Toxicity_Type" list="Toxicity_Type_list">
  <datalist id="Toxicity_Type_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>
<div class="form-section">
  <legend>Toxicity Grade</legend>
  <input type="text" name="Toxicity_Grade" id="Toxicity_Grade" list="Toxicity_Grade_list">
  <datalist id="Toxicity_Grade_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Toxicity Treatment</legend>
  <input type="text" name="Toxicity_Treatment" id="Toxicity_Treatment" list="Toxicity_Treatment_list">
  <datalist id="Toxicity_Treatment_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Toxicity Response</legend>
  <input type="text" name="Toxicity_Response" id="Toxicity_Response" list="Toxicity_Response_list">
  <datalist id="Toxicity_Response_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Toxicity At Cycle</legend>
  <input type="text" name="Toxicity_At_Cycle" id="Toxicity_At_Cycle" list="Toxicity_At_Cycle_list">
  <datalist id="Toxicity_At_Cycle_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Nact Change Due To Toxicity</legend>
  <input type="text" name="NACT_Change_Due_To_Toxicity" id="NACT_Change_Due_To_Toxicity" list="NACT_Change_Due_To_Toxicity_list">
  <datalist id="NACT_Change_Due_To_Toxicity_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nact-Preop Imaging Done</legend>
  <input type="text" name="Post_NACT-PreOP_Imaging_Done" id="Post_NACT-PreOP_Imaging_Done" list="Post_NACT-PreOP_Imaging_Done_list">
  <datalist id="Post_NACT-PreOP_Imaging_Done_list">
    <option value="Yes">
    <option value="No">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nat Size</legend>
  <input type="text" name="post_nat_size" id="post_nat_size" list="post_nat_size_list">
  <datalist id="post_nat_size_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nat Size Unit</legend>
  <input type="text" name="post_nat_size_unit" id="post_nat_size_unit" list="post_nat_size_unit_list">
  <datalist id="post_nat_size_unit_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Longest Dimesnion Post Nast</legend>
  <input type="text" name="longest_dimesnion_post_nast" id="longest_dimesnion_post_nast" list="longest_dimesnion_post_nast_list">
  <datalist id="longest_dimesnion_post_nast_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nat Size Measured By</legend>
  <input type="text" name="post_nat_size_measured_by" id="post_nat_size_measured_by" list="post_nat_size_measured_by_list">
  <datalist id="post_nat_size_measured_by_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Nact Imaging Date</legend>
  <input type="date" name="NACT_Imaging_Date" id="NACT_Imaging_Date" >
</div>

<div class="form-section">
  <legend>Nact Tumor Response Check Method</legend>
  <input type="text" name="NACT_Tumor_Response_Check_Method" id="NACT_Tumor_Response_Check_Method" list="NACT_Tumor_Response_Check_Method_list">
  <datalist id="NACT_Tumor_Response_Check_Method_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Nact Clinical Tumor Response Nact</legend>
  <input type="text" name="NACT_Clinical_Tumor_Response_NACT" id="NACT_Clinical_Tumor_Response_NACT" list="NACT_Clinical_Tumor_Response_NACT_list">
  <datalist id="NACT_Clinical_Tumor_Response_NACT_list">
    <option value="Complete">
    <option value="Partial">
    <option value="Residual disease">
    <option value="No response">
    <option value="Not Applicable">
  </datalist>
</div>

<div class="form-section">
  <legend>Nact Clinical Tumor Size</legend>
  <input type="text" name="NACT_Clinical_Tumor_Size" id="NACT_Clinical_Tumor_Size" list="NACT_Clinical_Tumor_Size_list">
  <datalist id="NACT_Clinical_Tumor_Size_list">
    <option value="Data Not Available">
    <option value="Not Applicable">
  </datalist>
</div>
<div class="form-section">
  <legend>NACT Clinical Tumor Size Unit</legend>
  <input type="text" name="NACT_Clinical_Tumor_Size_Unit" id="NACT_Clinical_Tumor_Size_Unit" list="NACT_Clinical_Tumor_Size_Unit_list">
  <datalist id="NACT_Clinical_Tumor_Size_Unit_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Clinical Response Impression</legend>
  <input type="text" name="NACT_Clinical_Response_Impression" id="NACT_Clinical_Response_Impression" list="NACT_Clinical_Response_Impression_list">
  <datalist id="NACT_Clinical_Response_Impression_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Clinical Response Node</legend>
  <input type="text" name="NACT_Clinical_Response_Node" id="NACT_Clinical_Response_Node" list="NACT_Clinical_Response_Node_list">
  <datalist id="NACT_Clinical_Response_Node_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Clinical Date Tumor Size Checked</legend>
  <input type="date" name="NACT_Clinical_Date_Tumor_Size_Checked" id="NACT_Clinical_Date_Tumor_Size_Checked">
</div>

<div class="form-section">
  <legend>Mid Nast Workup Y N</legend>
  <input type="text" name="mid_nast_workup_y_n" id="mid_nast_workup_y_n" list="mid_nast_workup_y_n_list">
  <datalist id="mid_nast_workup_y_n_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Modality</legend>
  <input type="text" name="mid_nast_modality" id="mid_nast_modality" list="mid_nast_modality_list">
  <datalist id="mid_nast_modality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Date</legend>
  <input type="date" name="mid_nast_mammogram_date" id="mid_nast_mammogram_date" >
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Focality</legend>
  <input type="text" name="mid_nast_mammogram_focality" id="mid_nast_mammogram_focality" list="mid_nast_mammogram_focality_list">
  <datalist id="mid_nast_mammogram_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Size</legend>
  <input type="text" name="mid_nast_mammogram_size" id="mid_nast_mammogram_size" list="mid_nast_mammogram_size_list">
  <datalist id="mid_nast_mammogram_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Nodes</legend>
  <input type="text" name="mid_nast_mammogram_nodes" id="mid_nast_mammogram_nodes" list="mid_nast_mammogram_nodes_list">
  <datalist id="mid_nast_mammogram_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Contralateral Side Findings</legend>
  <input type="text" name="mid_nast_mammogram_contralateral_side_findings" id="mid_nast_mammogram_contralateral_side_findings" list="mid_nast_mammogram_contralateral_side_findings_list">
  <datalist id="mid_nast_mammogram_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Clipping</legend>
  <input type="text" name="mid_nast_mammogram_clipping" id="mid_nast_mammogram_clipping" list="mid_nast_mammogram_clipping_list">
  <datalist id="mid_nast_mammogram_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Quadrant Location</legend>
  <input type="text" name="mid_nast_mammogram_quadrant_location" id="mid_nast_mammogram_quadrant_location" list="mid_nast_mammogram_quadrant_location_list">
  <datalist id="mid_nast_mammogram_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Mammogram Clock Position</legend>
  <input type="text" name="mid_nast_mammogram_clock_position" id="mid_nast_mammogram_clock_position" list="mid_nast_mammogram_clock_position_list">
  <datalist id="mid_nast_mammogram_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Date</legend>
  <input type="date" name="mid_nast_cesm_date" id="mid_nast_cesm_date" >
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Focality</legend>
  <input type="text" name="mid_nast_cesm_focality" id="mid_nast_cesm_focality" list="mid_nast_cesm_focality_list">
  <datalist id="mid_nast_cesm_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Size</legend>
  <input type="text" name="mid_nast_cesm_size" id="mid_nast_cesm_size" list="mid_nast_cesm_size_list">
  <datalist id="mid_nast_cesm_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Nodes</legend>
  <input type="text" name="mid_nast_cesm_nodes" id="mid_nast_cesm_nodes" list="mid_nast_cesm_nodes_list">
  <datalist id="mid_nast_cesm_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Contralateral Side Findings</legend>
  <input type="text" name="mid_nast_cesm_contralateral_side_findings" id="mid_nast_cesm_contralateral_side_findings" list="mid_nast_cesm_contralateral_side_findings_list">
  <datalist id="mid_nast_cesm_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Clipping</legend>
  <input type="text" name="mid_nast_cesm_clipping" id="mid_nast_cesm_clipping" list="mid_nast_cesm_clipping_list">
  <datalist id="mid_nast_cesm_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Quadrant Location</legend>
  <input type="text" name="mid_nast_cesm_quadrant_location" id="mid_nast_cesm_quadrant_location" list="mid_nast_cesm_quadrant_location_list">
  <datalist id="mid_nast_cesm_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Cesm Clock Position</legend>
  <input type="text" name="mid_nast_cesm_clock_position" id="mid_nast_cesm_clock_position" list="mid_nast_cesm_clock_position_list">
  <datalist id="mid_nast_cesm_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Date</legend>
  <input type="date" name="mid_nast_usg_date" id="mid_nast_usg_date" >
</div>

<div class="form-section">
  <legend>Mid Nast Usg Focality</legend>
  <input type="text" name="mid_nast_usg_focality" id="mid_nast_usg_focality" list="mid_nast_usg_focality_list">
  <datalist id="mid_nast_usg_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Size</legend>
  <input type="text" name="mid_nast_usg_size" id="mid_nast_usg_size" list="mid_nast_usg_size_list">
  <datalist id="mid_nast_usg_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Nodes</legend>
  <input type="text" name="mid_nast_usg_nodes" id="mid_nast_usg_nodes" list="mid_nast_usg_nodes_list">
  <datalist id="mid_nast_usg_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Contralateral Side Findings</legend>
  <input type="text" name="mid_nast_usg_contralateral_side_findings" id="mid_nast_usg_contralateral_side_findings" list="mid_nast_usg_contralateral_side_findings_list">
  <datalist id="mid_nast_usg_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Clipping</legend>
  <input type="text" name="mid_nast_usg_clipping" id="mid_nast_usg_clipping" list="mid_nast_usg_clipping_list">
  <datalist id="mid_nast_usg_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Quadrant Location</legend>
  <input type="text" name="mid_nast_usg_quadrant_location" id="mid_nast_usg_quadrant_location" list="mid_nast_usg_quadrant_location_list">
  <datalist id="mid_nast_usg_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Usg Clock Position</legend>
  <input type="text" name="mid_nast_usg_clock_position" id="mid_nast_usg_clock_position" list="mid_nast_usg_clock_position_list">
  <datalist id="mid_nast_usg_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Extent Of Irregularity</legend>
  <input type="text" name="mid_nast_extent_of_irregularity" id="mid_nast_extent_of_irregularity" list="mid_nast_extent_of_irregularity_list">
  <datalist id="mid_nast_extent_of_irregularity_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Dcis</legend>
  <input type="text" name="mid_nast_dcis" id="mid_nast_dcis" list="mid_nast_dcis_list">
  <datalist id="mid_nast_dcis_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Dcis Extent</legend>
  <input type="text" name="mid_nast_dcis_extent" id="mid_nast_dcis_extent" list="mid_nast_dcis_extent_list">
  <datalist id="mid_nast_dcis_extent_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Mid Nast Workup Comments</legend>
  <input type="text" name="mid_nast_workup_comments" id="mid_nast_workup_comments" list="mid_nast_workup_comments_list">
  <datalist id="mid_nast_workup_comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>
<div class="form-section">
  <legend>NACT Clinical Completion Status</legend>
  <input type="text" name="NACT_Clinical_Completion_Status" id="NACT_Clinical_Completion_Status" list="NACT_Clinical_Completion_Status_list">
  <datalist id="NACT_Clinical_Completion_Status_list">
    <option>NACT completed as per schedule.</option>
    <option>Not Completed.</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT NAHT Clinical End Date</legend>
  <input type="date" name="NACT_NAHT_Clinical_End_Date" id="NACT_NAHT_Clinical_End_Date">
</div>

<div class="form-section">
  <legend>Post Nast Workup Y N</legend>
  <input type="text" name="post_nast_workup_y_n" id="post_nast_workup_y_n" list="post_nast_workup_y_n_list">
  <datalist id="post_nast_workup_y_n_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Modality</legend>
  <input type="text" name="post_nast_modality" id="post_nast_modality" list="post_nast_modality_list">
  <datalist id="post_nast_modality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Date</legend>
  <input type="date" name="post_nast_mammogram_date" id="post_nast_mammogram_date" >
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Focality</legend>
  <input type="text" name="post_nast_mammogram_focality" id="post_nast_mammogram_focality" list="post_nast_mammogram_focality_list">
  <datalist id="post_nast_mammogram_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Size</legend>
  <input type="text" name="post_nast_mammogram_size" id="post_nast_mammogram_size" list="post_nast_mammogram_size_list">
  <datalist id="post_nast_mammogram_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Nodes</legend>
  <input type="text" name="post_nast_mammogram_nodes" id="post_nast_mammogram_nodes" list="post_nast_mammogram_nodes_list">
  <datalist id="post_nast_mammogram_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Contralateral Side Findings</legend>
  <input type="text" name="post_nast_mammogram_contralateral_side_findings" id="post_nast_mammogram_contralateral_side_findings" list="post_nast_mammogram_contralateral_side_findings_list">
  <datalist id="post_nast_mammogram_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Clipping</legend>
  <input type="text" name="post_nast_mammogram_clipping" id="post_nast_mammogram_clipping" list="post_nast_mammogram_clipping_list">
  <datalist id="post_nast_mammogram_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Quadrant Location</legend>
  <input type="text" name="post_nast_mammogram_quadrant_location" id="post_nast_mammogram_quadrant_location" list="post_nast_mammogram_quadrant_location_list">
  <datalist id="post_nast_mammogram_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Mammogram Clock Position</legend>
  <input type="text" name="post_nast_mammogram_clock_position" id="post_nast_mammogram_clock_position" list="post_nast_mammogram_clock_position_list">
  <datalist id="post_nast_mammogram_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Date</legend>
  <input type="date" name="post_nast_cesm_date" id="post_nast_cesm_date" >
</div>

<div class="form-section">
  <legend>Post Nast Cesm Focality</legend>
  <input type="text" name="post_nast_cesm_focality" id="post_nast_cesm_focality" list="post_nast_cesm_focality_list">
  <datalist id="post_nast_cesm_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Size</legend>
  <input type="text" name="post_nast_cesm_size" id="post_nast_cesm_size" list="post_nast_cesm_size_list">
  <datalist id="post_nast_cesm_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Nodes</legend>
  <input type="text" name="post_nast_cesm_nodes" id="post_nast_cesm_nodes" list="post_nast_cesm_nodes_list">
  <datalist id="post_nast_cesm_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Contralateral Side Findings</legend>
  <input type="text" name="post_nast_cesm_contralateral_side_findings" id="post_nast_cesm_contralateral_side_findings" list="post_nast_cesm_contralateral_side_findings_list">
  <datalist id="post_nast_cesm_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Clipping</legend>
  <input type="text" name="post_nast_cesm_clipping" id="post_nast_cesm_clipping" list="post_nast_cesm_clipping_list">
  <datalist id="post_nast_cesm_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Quadrant Location</legend>
  <input type="text" name="post_nast_cesm_quadrant_location" id="post_nast_cesm_quadrant_location" list="post_nast_cesm_quadrant_location_list">
  <datalist id="post_nast_cesm_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Cesm Clock Position</legend>
  <input type="text" name="post_nast_cesm_clock_position" id="post_nast_cesm_clock_position" list="post_nast_cesm_clock_position_list">
  <datalist id="post_nast_cesm_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Date</legend>
  <input type="date" name="post_nast_usg_date" id="post_nast_usg_date">
</div>

<div class="form-section">
  <legend>Post Nast Usg Focality</legend>
  <input type="text" name="post_nast_usg_focality" id="post_nast_usg_focality" list="post_nast_usg_focality_list">
  <datalist id="post_nast_usg_focality_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Size</legend>
  <input type="text" name="post_nast_usg_size" id="post_nast_usg_size" list="post_nast_usg_size_list">
  <datalist id="post_nast_usg_size_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Nodes</legend>
  <input type="text" name="post_nast_usg_nodes" id="post_nast_usg_nodes" list="post_nast_usg_nodes_list">
  <datalist id="post_nast_usg_nodes_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Contralateral Side Findings</legend>
  <input type="text" name="post_nast_usg_contralateral_side_findings" id="post_nast_usg_contralateral_side_findings" list="post_nast_usg_contralateral_side_findings_list">
  <datalist id="post_nast_usg_contralateral_side_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Clipping</legend>
  <input type="text" name="post_nast_usg_clipping" id="post_nast_usg_clipping" list="post_nast_usg_clipping_list">
  <datalist id="post_nast_usg_clipping_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Quadrant Location</legend>
  <input type="text" name="post_nast_usg_quadrant_location" id="post_nast_usg_quadrant_location" list="post_nast_usg_quadrant_location_list">
  <datalist id="post_nast_usg_quadrant_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Usg Clock Position</legend>
  <input type="text" name="post_nast_usg_clock_position" id="post_nast_usg_clock_position" list="post_nast_usg_clock_position_list">
  <datalist id="post_nast_usg_clock_position_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Extent Of Irregularity</legend>
  <input type="text" name="post_nast_extent_of_irregularity" id="post_nast_extent_of_irregularity" list="post_nast_extent_of_irregularity_list">
  <datalist id="post_nast_extent_of_irregularity_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Dcis</legend>
  <input type="text" name="post_nast_dcis" id="post_nast_dcis" list="post_nast_dcis_list">
  <datalist id="post_nast_dcis_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Dcis Extent</legend>
  <input type="text" name="post_nast_dcis_extent" id="post_nast_dcis_extent" list="post_nast_dcis_extent_list">
  <datalist id="post_nast_dcis_extent_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Post Nast Workup Comments</legend>
  <input type="text" name="post_nast_workup_comments" id="post_nast_workup_comments" list="post_nast_workup_comments_list">
  <datalist id="post_nast_workup_comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>
<div class="form-section">
  <legend>NACT Trastuzumab Status</legend>
  <input type="text" name="NACT_Trastuzumab_Status" id="NACT_Trastuzumab_Status" list="NACT_Trastuzumab_Status_list">
  <datalist id="NACT_Trastuzumab_Status_list">
    <option>Yes</option>
    <option>No</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Trastuzumab Regime</legend>
  <input type="text" name="NACT_Trastuzumab_Regime" id="NACT_Trastuzumab_Regime" list="NACT_Trastuzumab_Regime_list">
  <datalist id="NACT_Trastuzumab_Regime_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NACT Trastuzumab Courses Taken</legend>
  <input type="text" name="NACT_Trastuzumab_Courses_Taken" id="NACT_Trastuzumab_Courses_Taken" list="NACT_Trastuzumab_Courses_Taken_list">
  <datalist id="NACT_Trastuzumab_Courses_Taken_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NAHT Status</legend>
  <input type="text" name="NAHT_Status" id="NAHT_Status" list="NAHT_Status_list">
  <datalist id="NAHT_Status_list">
    <option>Yes</option>
    <option>No</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NAHT Type</legend>
  <input type="text" name="NAHT_Type" id="NAHT_Type" list="NAHT_Type_list">
  <datalist id="NAHT_Type_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NAHT Duration</legend>
  <input type="text" name="NAHT_Duration" id="NAHT_Duration" list="NAHT_Duration_list">
  <datalist id="NAHT_Duration_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>NAHT Side Effects</legend>
  <input type="text" name="NAHT_Side_Effects" id="NAHT_Side_Effects" list="NAHT_Side_Effects_list">
  <datalist id="NAHT_Side_Effects_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Clip Number</legend>
  <input type="text" name="Clip_Number" id="Clip_Number" list="Clip_Number_list">
  <datalist id="Clip_Number_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Clip Date</legend>
  <input type="date" name="Clip_Date" id="Clip_Date" >
</div>

<div class="form-section">
  <legend>Clip Insertion After Cycle</legend>
  <input type="text" name="Clip_Insertion_After_Cycle" id="Clip_Insertion_After_Cycle" list="Clip_Insertion_After_Cycle_list">
  <datalist id="Clip_Insertion_After_Cycle_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Ovarian Oophorectomy</legend>
  <input type="text" name="Ovarian_Oophorectomy" id="Ovarian_Oophorectomy" list="Ovarian_Oophorectomy_list">
  <datalist id="Ovarian_Oophorectomy_list">
    <option>Yes</option>
    <option>No</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Ovarian Ablation</legend>
  <input type="text" name="Ovarian_Ablation" id="Ovarian_Ablation" list="Ovarian_Ablation_list">
  <datalist id="Ovarian_Ablation_list">
    <option>Yes</option>
    <option>No</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Comments</legend>
  <input type="text" name="Comments" id="Comments" list="Comments_list">
  <datalist id="Comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Updated By</legend>
  <input type="text" name="Updated_By" id="Updated_By" list="Updated_By_list">
</div>

<div class="form-section">
  <legend>Last Updated By</legend>
  <input type="text" name="Last_Updated_By" id="Last_Updated_By" list="Last_Updated_By_list">
  <datalist id="Last_Updated_By_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Effect Nat Clean Calculated Field</legend>
  <input type="text" name="effect_nat_clean_calculated_field" id="effect_nat_clean_calculated_field" list="effect_nat_clean_calculated_field_list">
  <datalist id="effect_nat_clean_calculated_field_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Case Summ Nast Comments</legend>
  <input type="text" name="case_summ_nast_comments" id="case_summ_nast_comments" list="case_summ_nast_comments_list">
  <datalist id="case_summ_nast_comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>
<div>
          <button>Submit</button>
      </div>
</form>
`,
    "Genetics":`
          <form id="geneticsForm" onsubmit="genetics(event)">
          <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
          <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>📁 File Number</legend>
          <input type="text" name="file_number" id="file_number">
      </div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>👤 Patient Name</legend>
          <input type="text" name="patient_name" id="patient_name">
          </div>
      </div>
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>⚧️ Gender</legend>
          <input type="text" name="gender" id="gender" list="gender_datalist">
          <datalist id="gender_datalist">
              <option value="Male">
              <option value="Female">
          </datalist>
      </div>
      <div class="form-section measurement-card">
              <legend>🎂 Age Of Diagnosis</legend>
          <input type="text" name="age_of_diagnosis" id="age_of_diagnosis">
      </div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧬 Subtype</legend>
          <input type="text" name="subtype" id="subtype"></div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧾 Report Id</legend>
          <input type="text" name="report_id" id="report_id"></div></div>
          <div class="form-section">
          <legend>🎯 Breast Cancer Treatment Stage:</legend>
          <input type="text" name="breast_cancer_treatment_stage" id="breast_cancer_treatment_stage">
      </div>
      <div class="form-section">
          <legend>🔍 Indication Test</legend>
          <input type="text" name="indication_test" id="indication_test">
      </div>
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>🧑‍⚕️ Pre Test Counselling</legend>
          <input type="text" name="pre_test_counsell_y_n" id="pre_test_counsell_y_n" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist>
      </div>
      <div class="form-section measurement-card">
              <legend>🗓️ Counselling Date</legend>
          <input type="date" name="counselling_date" id="counselling_date">
      </div></div>
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>🧪 Sample Collection Date</legend>
          <input type="date" name="sample_collection_date" id="sample_collection_date">
      </div>
      <div class="form-section measurement-card">
              <legend>📄 Test Report Date</legend>
          <input type="date" name="test_report_date" id="test_report_date">
      </div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🏥 Test Centre 1</legend>
          <input type="text" name="test_centre_1" id="test_centre_1"></div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧫 Test Type 1</legend>
          <input type="text" name="test_type_1" id="test_type_1"></div></div><div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>🆔 Test Id</legend>
          <input type="text" name="test_id" id="test_id">
      </div>
      <div class="form-section measurement-card">
              <legend>✍️ Consent Test</legend>
          <input type="text" name="consent_test" id="consent_test" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist>
      </div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧬 Mutated Genes</legend>
          <input type="text" name="mutated_genes" id="mutated_genes"></div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧬 Pathogenic Mutation</legend>
          <input type="text" name="pathogenic_mutation_y_n" id="pathogenic_mutation_y_n" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist>
          </div>
          <div class="input-legend-pair">
              <legend>🧪 Pathogenic Mutated Gene</legend>
          <input type="text" name="pathogenic_mutated_gene" id="pathogenic_mutated_gene"></div></div>
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>📋 Post Test Counselling Requirement</legend>
          <input type="text" name="post_test_counselling_requirement_y_n_p" id="post_test_counselling_requirement_y_n_p" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist>
      </div>
      <div class="form-section measurement-card">
              <legend>📅 Date Post Counselling</legend>
          <input type="date" name="date_post_counselling" id="date_post_counselling">
      </div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🏥 Primary Cancer Diagnosis</legend>
          <input type="text" name="primary_cancer_diagnosis" id="primary_cancer_diagnosis">
          </div>
          <div class="input-legend-pair">
              <legend>🧫 Sample Type</legend>
          <input type="text" name="sample_type" id="sample_type"></div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>📁 Project</legend>
          <input type="text" name="project_yes_no" id="project_yes_no" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist></div>
          <div class="form-section">
              <legend>💬 Comments</legend>
          <input type="text" name="comments" id="comments"></div></div>
      <div class="form-section">
          <legend>📂 File Path Reports</legend>
          <input type="text" name="file_path_reports" id="file_path_reports"></div>
      <div class="form-section">
          <legend>🧾 Pedigree Register</legend>
          <input type="text" name="pedigree_register" id="pedigree_register"></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🔗 Cascade ID</legend>
          <input type="text" name="cascade_id" id="cascade_id">
          </div>
          <div class="input-legend-pair">
              <legend>🧬 Gene Mutated</legend>
          <input type="text" name="gene_mutated" id="gene_mutated"></div></div>
      <div class="form-section">
          <legend>🧬 Chromosome Genomice Coord</legend>
          <input type="text" name="chromosome_genomice_coord" id="chromosome_genomice_coord"></div>
      <div class="form-section">
          <legend>🔤 CDNA Change</legend>
          <input type="text" name="cdna_change" id="cdna_change"></div>
      <div class="form-section">
          <legend>🧬 Protein Hugo</legend>
          <input type="text" name="protein_hugo" id="protein_hugo"></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🌍 Region Affected</legend>
          <input type="text" name="region_affected" id="region_affected"></div></div>
      <div class="form-section">
          <legend>🧬 Type Mutation</legend>
          <input type="text" name="type_mutation" id="type_mutation"></div>
      <div class="form-section">
          <legend>🧪 Zygosity</legend>
          <input type="text" name="zygosity" id="zygosity"></div>
      <div class="form-section">
          <legend>📂 Primary Classification </legend>
          <input type="text" name="primary_classification" id="primary_classification"></div>
      <div class="form-section">
          <legend>📄 mRNA Reference</legend>
          <input type="text" name="mrna_reference" id="mrna_reference"></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🔁 Reclassification</legend>
          <input type="text" name="reclassification_y_n" id="reclassification_y_n" list="y/n_datalist">
          <datalist id="y/n_datalist">
              <option value="Yes">
              <option value="No">
          </datalist>
          </div>
          <div class="input-legend-pair">
              <legend>📋 Reclassified Class</legend>
          <input type="text" name="reclassified_class" id="reclassified_class"></div></div>
      <div id="measurementsCardGroup" class="card-group">
      <div class="form-section measurement-card">
              <legend>📅 Reclassified Report Date:</legend>
          <input type="date" name="reclassified_report_date" id="reclassified_report_date">
      </div></div>
      <div class="form-section">
          <legend>🏥 Test Centre 2:</legend>
          <input type="text" name="test_centre_2" id="test_centre_2">

          <legend>🧫 Test Type 2:</legend>
          <input type="text" name="test_type_2" id="test_type_2">
      </div>
      <div class="form-section">
          <legend>🔢 Test Code:</legend>
          <input type="text" name="test_code" id="test_code">
      </div>

      <div class="form-section">
          <legend>🧬 Genes:</legend>
          <input type="text" name="genes" id="genes">
      </div>

      <div class="form-section">
          <legend>🧬 Secondary Genes:</legend>
          <input type="text" name="secondary_genes" id="secondary_genes">
      </div>

      <div class="form-section">
          <legend>🧬 Sequencing Type:</legend>
          <input type="text" name="sequencing_type" id="sequencing_type">
      </div>

      <div class="form-section">
          <legend>🧾 Data Versions:</legend>
          <input type="text" name="data_versions" id="data_versions">
      </div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>👥 Index Cascade Relationship Degree:</legend>
          <input type="text" name="index_cascade_relationship_degree" id="index_cascade_relationship_degree"></div></div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
            <legend>👤 Index Cascade Relationship:</legend>
          <input type="text" name="index_cascade_relationship" id="index_cascade_relationship">
          </div>
      </div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>👪 Index Cascade Relationship Maternal/Paternal:</legend>
          <input type="text" name="index_cascade_relationship_maternal_paternal" id="index_cascade_relationship_maternal_paternal">
          </div>
      </div>
      <div id="Section" class="form-section">
          <div class="input-legend-pair">
              <legend>🧾 Family History Cancer:</legend>
          <input type="text" name="family_history_cancer" id="family_history_cancer">
          </div>
      </div>
      <div class="genetics_button">
          <button>Submit</button>
      </div>
      </form>
    `,
    "Flight Plan": `
    <div class="flight-plan">
  <form id="flight_plan" onsubmit="flight_plan(event)">
    <!-- CSRF and Patient ID -->
    <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
    <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
    
    <!-- Upload Section -->
    <div class="flex-row space-between">
      <label>
        Upload Image/PDF:
        <input type="file" name="file" accept=".pdf, image/*" id="flight_plan_image_upload">
        <img src="" alt="Base64 Image" id="flight_plan_image_preview" width="300" height="250" style="width:300px; height:250px; object-fit:contain;" />
      </label>
    </div>

    <!-- Shared Decision Making -->
    <div class="medical-history-section">
      <h4>Shared Decision Making</h4>
      <textarea
        name="shared_decision_making"
        id="decision_making"
        placeholder="Enter shared decision making details..."></textarea>
    </div>

    <!-- Notes/Comments -->
    <div class="medical-history-section">
      <h4>Notes / Comments</h4>
      <textarea
        name="notes_comments"
        id="notes_comment"
        placeholder="Enter any additional notes or comments..."></textarea>
    </div>

    

    <!-- Submit Button -->
    <div class="submit-section">
      <button type="submit" class="submit-btn">Submit Flight Plan</button>
    </div>
  </form>
</div>
    `,
    "Surgery_Mastectomy":`
    <form id="surgicalForm" onsubmit="">
    <div id="breasttumorclassificationSection" class="form-section">
    <h3>👩 Breast Tumor Classification:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="malignantlb">Malignant- Left Breast</label>
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="benignlb">Benign- Left Breast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="malignantrb">Malignant- RightBreast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="benignrb">Benign- RightBreast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="not_applicable">Not Applicable </label></div>
    </div>
    </div>
<h1 style="text-align: center; font-family: 'Georgia', serif;">Breast Oncosurgery Details</h1>

<div id="hospitalSection" class="form-section">
    <h3>🏥 Hospital:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="jehangir_hospital">Jehangir Hospital</label>
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="ruby_hall_clinic">Ruby Hall Clinic</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="oyester&pearl">Oyester & Pearl</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="others">Others</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="hospital_oncosurgery" name="hospital_oncosurgery" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="hospital_oncosurgery_others" name="others"></div>
    </div>

    <div id="surgerydateSection" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Surgery:</legend><input type="date" name="surgery_date" id="oncosurgery_date_of_surgery">
    </div>
</div>
<div id="anaesthetistnameSection" class="form-section">
    <div class="input-legend-pair">
        <legend>💉 Anaesthetist Name:</legend><input type="text" name="anaesthetist-name" id="oncosurgery_anaesthetist_name">   
    </div>
</div>
<div id="diagnosisSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Diagnosis:</legend><input type="text" name="diagnosis" id="oncosurgery_disgnosis">
    </div>
</div>

<div id="pastbreastsurgicalhistorySection" class="form-section">
    <h3>📜 Past Breast Surgical History:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="oncosurgery_past_breast_surgical_history" value="yes">Yes</label>
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="oncosurgery_past_breast_surgical_history" value="no">No</label> 
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="oncosurgery_past_breast_surgical_history" value="data_not_available">Data Not Available </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Yes Enter History Details:</legend><input type="text" id="oncosurgery_past_breast_surgical_history_details" name="pastbreastsurgicalhistorydetails"></div>
</div>

<div id="sugerynotesSection" class="form-section">
    <div class="input-legend-pair">
        <legend>📋 Surgery Notes:</legend><input type="text" name="surgerynotes" id="oncosurgery_surgery_notes">
    </div>

    <div class="card-row"><summary><a href="#common">Malignant, Benign & Others(only if Breast Tumor Classification is Data Not Available/Not Applicable)</a></summary></div><br>

</div>

<div id="breastwithtumorSection" class="form-section">
    <h3>🩺 Breast with Tumor (Location of Lesion):</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="left">Left</label>
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="right">Right</label> 
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="not_applicable">Not Applicable </label></div>
</div>

<div id="breastwithouttumorSection" class="form-section">
    <h3>🩺 Breast without Tumor:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="left">Left</label>
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="right">Right</label> 
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="not_applicable">Not Applicable </label></div>
</div>

<div id="lesioncategorylocationSection" class="form-section">
    <h3>📍 Location of Lesion Category:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="unilateral">Unilateral</label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="bilateral">Bilateral</label> 
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="not_applicable">Not Applicable </label></div>
</div>

<div id="lesion1Section" class="form-section">
    <h3>📍 Lesion-1 Quadrant Loaction within the Breast:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="uoq">UOQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="uiq">UIQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="loq">LOQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="liq">LIQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="cq">CQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="uq">UQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="lq">LQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_1_quadrant_location" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="lesion2Section" class="form-section">
    <h3>📍 Lesion-2 Quadrant Loaction within the Breast:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="uoq">UOQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="uiq">UIQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="loq">LOQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="liq">LIQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="cq">CQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="uq">UQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="lq">LQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="lesion_2_quadrant_location" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="clockpositionlesion1Section" class="form-section">
    <h3>🕛 Clock Positon of Lesion-1:</h3>
    <div  class="form-section"><div class="input-legend-pair"><legend>Clock Position:</legend><input type="text" id="clock_position_of_lesion_1" name="clock_position_lesion1" list="not-data"></div></div>
    <datalist id="not-data">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="clockpositionlesion2Section" class="form-section">
    <h3>🕛 Clock Positon of Lesion-2:</h3>
    <div  class="form-section"><div class="input-legend-pair"><legend>Clock Position:</legend><input type="text" id="clock_position_of_lesion_2" name="clock_position_lesion2" list="not-data"></div></div>
    <datalist id="not-data">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="benigncasetypeSection" class="form-section">
    <h3>🔎 Type of Benign Case:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="fibroadenomas">Fibroadenomas</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="cysts">Cysts</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="intraductal_papilloma">Intraductal Papilloma</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="breast_abscess">Breast Abscess</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="duct_ectasia">Duct Ectasia</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="phyllodes_tumors">Phyllodes Tumors</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="fat_necrosis">Fat Necrosis</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="mastitis">Mastitis</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="adenosis">Adenosis</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="hyperplasia">Hyperplasia(Ductal or Lobular)</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="others">Others</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="benign_case_type_others" name="benigncasetypeothers"></div>
</div>

<div id="surgerytypeSection" class="form-section">
    <h3>🩺 Surgery Type:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_surgery" name="surgery_type" value="mastectomy">Mastectomy</label>
        <label><input type="checkbox" id="type_of_surgery" name="surgery_type" value="">Total Reconstruction</label> 
        <label><input type="checkbox" id="type_of_surgery" name="surgery_type" value="">Prophylactic Contralateral Mastectomy</label> 
        </div>
    </div>

<div id="surgeryclassificationSection" class="form-section">
    <h3>🔎 Surgery Classification:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="mastectomy">Mastectomy</label>
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="mastectomy+implant_based_reconstruction">Mastectomy + Implant Based Reconstruction</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="mastectomy+autologous_reconstruction">Mastectomy + Autologous(Flap Based)Reconstruction</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="mastectomy+implant+flap_based_reconstruction">Mastectomy + Implant+Flap Based Reconstruction</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="not_applicable">Not Applicable </label></div>
</div>

<details class="card-row">
  <summary>Surgery Type(For Navigation)</summary>
  <div class="card-options">
    <div class="surgery-card"><a href="#mastectomy">Mastectomy</a></div>
    <div class="surgery-card"><a href="#totalreconstruction">Reconstruction</a></div>
    <div class="surgery-card"><a href="#prophylacticcontralateralmastectomy">PCM</a></div>
    <div class="surgery-card"><a href="#mastectomy+reconstruction">Mastectomy+<br>Total Reconstruction</a></div>
    <div class="surgery-card"><a href="#bcs+mastectomy+reconstruction">BCS, Mastectomy+<br>Total Reconstruction</a></div>
    <!-- Add more as needed -->
  </div>
</details>

<h1 id="mastectomy" style="text-align: center; font-family: 'Georgia', serif;">Mastectomy</h1>

<div id="mastectomytypeSection" class="form-section">
    <h3>🔎 Type of Mastectomy:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="mrm">MRM</label>
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="nac_sparing">NAC Sparing</label> 
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="simple_mastectomy">Simple Mastectomy</label> 
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="skin_sparing">Skin Sparing</label> 
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="Skin_reducing">Skin Reducing</label> 
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="salvage_mastectomy">Salvage Mastectomy</label> 
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_mastectomy" name="mastectomy_type" value="not_applicable">Not Applicable </label></div>
    </div>

<div id="breastsizeSection" class="form-section">
    <h3>🔎 Breast Size:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="extra_small">Extra Small</label>
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="small">Small</label> 
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="medium">Medium</label> 
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="large">Large</label> 
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="xl">XL</label> 
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="xxl">XXL</label>  
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="breast_size_sx" name="mastectomy_breast_size" value="not_applicable">Not Applicable </label></div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="mastumorWeightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Tumor Tissue Removed(gms):</legend>
        <input type="text" name="weight_of_tumor_tissue_removed_mas" id="wt_of_tumor_tissue_removed_gms" placeholder="eg.150">
    </div>
    <div id="mastissueVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tissue Specimen Removed(cms):</legend>
        <input type="text" name="volume_of_tissue_specimen_removed_mas" id="vol_of_tissue_specimen_removed_cms_sx" placeholder="eg.250">
    </div>
    <div id="mastumorVolumeSection" class="form-section measurement-card">
        <legend>🧪Volume of Tumor Removed(cms):</legend>
        <input type="text" name="volume_of_tumor_removed_mas" id="vol_of_tumor_removed_cms_sx" placeholder="eg.100">
    </div>
    </div>
 <h1 id="totalreconstruction" style="text-align: center; font-family: 'Georgia', serif;">Total Reconstruction</h1>

    <div id="wholebreastreconstructiontypeSection" class="form-section">
    <h3>🔎 Type of Whole Breast Reconstruction:</h3>whole_breast_reconstruction_type
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_whole_breast_reconstruction" name="whole_breast_reconstruction_type" value="implant_based_reconstruction">Implant Based Reconstruction</label> 
        <label><input type="radio" id="type_of_whole_breast_reconstruction" name="whole_breast_reconstruction_type" value="autologous_reconstruction">Autologous(Flap Based)Reconstruction</label> 
        <label><input type="radio" id="type_of_whole_breast_reconstruction" name="whole_breast_reconstruction_type" value="implant+flap_based_reconstruction">Implant+Flap Based Reconstruction</label> 
        <label><input type="radio" id="type_of_whole_breast_reconstruction" name="whole_breast_reconstruction_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_whole_breast_reconstruction" name="whole_breast_reconstruction_type" value="not_applicable">Not Applicable </label></div>
    </div>

<details class="card-row">
  <summary>Total Reconstruction (For Navigation)</summary>
  <div class="card-options">
    <div class="surgery-card"><a href="#ibr">Implant Based Reconstruction</a></div>
    <div class="surgery-card"><a href="#ar">Autologous Reconstruction</a></div>
    <div class="surgery-card"><a href="#i+fbr">Implant+Flap Based Reconstruction</a></div></div>
</details>


    <h1 id="ibr" style="text-align: center; font-family: 'Georgia', serif;">Implant Based Reconstruction</h1>

    <div id="implanttypeSection" class="form-section">
    <h3>🔎 Type of Implant:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="ibr_type_of_implant" name="implant_type" value="fixed_volume"> Fixed Volume</label>
        <label><input type="radio" id="ibr_type_of_implant" name="implant_type" value="dual_lumen"> Dual Lumen</label>
        <label><input type="radio" id="ibr_type_of_implant" name="implant_type" value="others">Others</label> 
        <label><input type="radio" id="ibr_type_of_implant" name="implant_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="ibr_type_of_implant" name="implant_type" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="type_of_implant_others" name="implanttypeothers"></div>
</div>

<div id="implanttextureSection" class="form-section">
    <h3>🔬 Texture of Implant:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="ibr_texture_of_implant" name="implant_texture" value="smooth"> Smooth</label>
        <label><input type="radio" id="ibr_texture_of_implant" name="implant_texture" value="textured"> Textured</label> 
        <label><input type="radio" id="ibr_texture_of_implant" name="implant_texture" value="micro_textured"> Micro-textured</label> 
        <label><input type="radio" id="ibr_texture_of_implant" name="implant_texture" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="ibr_texture_of_implant" name="implant_texture" value="not_applicable">Not Applicable </label></div>
</div>

<div id="implantbrandSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Implant Brand:</legend><input type="text" name="implant_brand_notes" id="ibr_implant_brand">
    </div>
</div>

<div id="implantmaterialSection" class="form-section">
    <h3>🔎 Implant Material:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="ibr_implant_material" name="implant_material" value="polyurethane"> Polyurethane</label>
        <label><input type="radio" id="ibr_implant_material" name="implant_material" value="silicon"> Silicon</label> 
        <label><input type="radio" id="ibr_implant_material" name="implant_material" value="others">Others</label> 
        <label><input type="radio" id="ibr_implant_material" name="implant_material" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="ibr_implant_material" name="implant_material" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="implant_material_others" name="implantmaterialothers"></div>
</div>

<div id="implantvolumeSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Volume/Size of the Impant:</legend><input type="number" id="ibr_volume_size_of_implant" name="implant_volume">
    </div>
</div>

<div id="implantslingSection" class="formx -section">
    <h3>📋 Implant Sling Details:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="ibr_implant_sling_details" name="implant_sling_details" value="non_sling_conventional"> Non-Sling Conventional IBRS</label>
        <label><input type="radio" id="ibr_implant_sling_details" name="implant_sling_details" value="sling_alds"> Sling ALDS</label>
        <label><input type="radio" id="ibr_implant_sling_details" name="implant_sling_details" value="a_alds"> A-ALDS</label>
        <label><input type="radio" id="ibr_implant_sling_details" name="implant_sling_details" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="ibr_implant_sling_details" name="implant_sling_details" value="not_applicable">Not Applicable </label></div>
</div>
<h1 id="ar" style="text-align: center; font-family: 'Georgia', serif;">Autologous (Flap Based) Reconstruction</h1>

<div id="flaptypesSection" class="form-section">
    <h3>🔎 Type of Flaps:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="fbr_type_of_flaps" name="flap_types" value="ld">LD</label>
        <label><input type="radio" id="fbr_type_of_flaps" name="flap_types" value="diep">DIEP</label> 
        <label><input type="radio" id="fbr_type_of_flaps" name="flap_types" value="others">Others</label> 
        <label><input type="radio" id="fbr_type_of_flaps" name="flap_types" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="fbr_type_of_flaps" name="flap_types" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="flap_type_others" name="flaptypeothers"></div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="numberofflapsSection" class="form-section measurement-card">
        <legend>📋 No. of Flaps:</legend>
        <input type="text" name="number-of-flaps" id="fbr_no_of_flaps" placeholder="Type Here">
    </div>
    <div id="flapsizeSection" class="form-section measurement-card">
        <legend>🔎 Size of Flap(cms):</legend>
        <input type="text" name="flap_size" id="fbr_size_of_flap_cms" placeholder="Type Here">
    </div>
    <div id="flapweightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Flap(gms):</legend>
        <input type="text" name="flap_weight" id="fbr_weight_of_flaps_gms" placeholder="eg.100">
    </div>
    </div>

<div id="flapvascularitySection" class="form-section">
    <h3>👩‍⚕️ Flap Vascularity Assessed By:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="fbr_flap_vascularity_accessed_by" name="flap_vascularity" value="icg">ICG</label> 
        <label><input type="radio" id="fbr_flap_vascularity_accessed_by" name="flap_vascularity" value="others">Others</label> 
        <label><input type="radio" id="fbr_flap_vascularity_accessed_by" name="flap_vascularity" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="fbr_flap_vascularity_accessed_by" name="flap_vascularity" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="flap_vascularity_others" name="flapvascularityothers"></div>
</div>

<div id="flapassessmentSection" class="form-section">
    <h3>🔎 Flap Assessment:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="fbr_flap_assessment" name="flap_assessment" value="good">Good</label>
        <label><input type="radio" id="fbr_flap_assessment" name="flap_assessment" value="fair">Fair</label> 
        <label><input type="radio" id="fbr_flap_assessment" name="flap_assessment" value="poor">Poor</label>  
        <label><input type="radio" id="fbr_flap_assessment" name="flap_assessment" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="fbr_flap_assessment" name="flap_assessment" value="not_applicable">Not Applicable </label></div>
</div>
<h1 id="i+fbr" style="text-align: center; font-family: 'Georgia', serif;">Implant + Flap Based Reconstruction</h1>

<div id="cobinationflapstypeSection" class="form-section">
    <h3>🔎 Type of Combination Flaps:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_combination_flaps" name="type_of_combination_flaps" value="LD + Implant"> LD + Implant</label>
        <label><input type="checkbox" id="type_of_combination_flaps" name="type_of_combination_flaps" value="Extended LD + Implant"> Extended LD + Implant</label> 
        <label><input type="checkbox" id="type_of_combination_flaps" name="type_of_combination_flaps" value="PF + Implant"> PF + Implant</label> 
        <label><input type="checkbox" id="type_of_combination_flaps" name="type_of_combination_flaps" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_combination_flaps" name="type_of_combination_flaps" value="not_applicable">Not Applicable </label></div>
    </div>

<div id="perforatorflapusedSection" class="form-section">
    <h3>🔎 Type of Perforator Flap Used:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="Thoraco-Epigastric Flap"> Thoraco-Epigastric Flap</label>
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="LICAP"> LICAP</label> 
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="AICAP"> AICAP</label> 
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="MICAP"> MICAP</label>
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="LTAP"> LTAP</label> 
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="TDAP"> TDAP</label> 
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="Dual Flap"> Dual Flap</label>
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="Multiple/ Combination Flap"> Multiple/ Combination Flap</label>  
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_pf_used" name="perforator_flap" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>If Dual Flap Specify:</legend><input type="text" id="dual_perforator_flap_others" name="dual_perforator_flap-others"></div>
        <div class="input-legend-pair"><legend>If Multiple/Combination Flap Specify:</legend><input type="text" id="multiple_perforator_flap_others" name="multiple_perforator_flap-others"></div>
</div>

<div id="cobinationtypeSection" class="form-section">
    <h3>🔎 Combination Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="combination_type" name="type_of_combination" value="Single">Single</label>
        <label><input type="radio" id="combination_type" name="type_of_combination" value="Multiple">Multiple</label> 
        <label><input type="radio" id="combination_type" name="type_of_combination" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="combination_type" name="type_of_combination" value="not_applicable">Not Applicable </label></div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="numberofflapsSection" class="form-section measurement-card">
        <legend>📋 No. of Flaps:</legend>
        <input type="text" name="number-of-flaps" id="no_of_flaps" placeholder="Type Here">
    </div>
    <div id="flapsizeSection" class="form-section measurement-card">
        <legend>🔎 Size of Flap(cms):</legend>
        <input type="text" name="flap_size" id="size_of_flaps_cms" placeholder="Type Here">
    </div>
    <div id="flapweightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Flap(gms):</legend>
        <input type="text" name="flap_weight" id="weight_of_flaps_gms" placeholder="eg.100">
    </div>
    </div>

<div id="flapvascularitySection" class="form-section">
    <h3>👩‍⚕️ Flap Vascularity Assessed By:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="flap_vascularity_assessed_by" name="ifbr_flap_vascularity" value="icg">ICG</label> 
        <label><input type="radio" id="flap_vascularity_assessed_by" name="ifbr_flap_vascularity" value="others">Others</label> 
        <label><input type="radio" id="flap_vascularity_assessed_by" name="ifbr_flap_vascularity" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="flap_vascularity_assessed_by" name="ifbr_flap_vascularity" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="ifbr_flap_vascularity_others" name="ifbrflapvascularityothers"></div>
</div>

<div id="flapassessmentSection" class="form-section">
    <h3>🔎 Flap Assessment:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="flap_assessment" name="ifbr_flap_assessment" value="good">Good</label>
        <label><input type="radio" id="flap_assessment" name="ifbr_flap_assessment" value="fair">Fair</label> 
        <label><input type="radio" id="flap_assessment" name="ifbr_flap_assessment" value="poor">Poor</label>  
        <label><input type="radio" id="flap_assessment" name="ifbr_flap_assessment" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="flap_assessment" name="ifbr_flap_assessment" value="not_applicable">Not Applicable </label></div>
</div>

<div id="implanttypeSection" class="form-section">
    <h3>🔎 Type of Implant:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_implant" name="ifbr_implant_type" value="fixed_volume"> Fixed Volume</label>
        <label><input type="radio" id="type_of_implant" name="ifbr_implant_type" value="dual_lumen"> Dual Lumen</label>
        <label><input type="radio" id="type_of_implant" name="ifbr_implant_type" value="others">Others</label> 
        <label><input type="radio" id="type_of_implant" name="ifbr_implant_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_implant" name="ifbr_implant_type" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="ifbr_type_of_implant_others" name="ifbrimplanttypeothers"></div>
</div>

<div id="implanttextureSection" class="form-section">
    <h3>🔎 Texture of Implant:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="texture_of_implant" name="ifbr_implant_texture" value="smooth"> Smooth</label>
        <label><input type="radio" id="texture_of_implant" name="ifbr_implant_texture" value="textured"> Textured</label> 
        <label><input type="radio" id="texture_of_implant" name="ifbr_implant_texture" value="micro_textured"> Micro-textured</label> 
        <label><input type="radio" id="texture_of_implant" name="ifbr_implant_texture" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="texture_of_implant" name="ifbr_implant_texture" value="not_applicable">Not Applicable </label></div>
</div>

<div id="implantbrandSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Implant Brand:</legend><input type="text" name="ifbr_implant_brand_notes" id="implant_brand">
    </div>
</div>

<div id="implantmaterialSection" class="form-section">
    <h3>📋 Implant Material:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="implant_material" name="ifbr_implant_material" value="polyurethane"> Polyurethane</label>
        <label><input type="radio" id="implant_material" name="ifbr_implant_material" value="silicon"> Silicon</label> 
        <label><input type="radio" id="implant_material" name="ifbr_implant_material" value="others">Others</label> 
        <label><input type="radio" id="implant_material" name="ifbr_implant_material" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="implant_material" name="ifbr_implant_material" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="ifbr_implant_material_others" name="ifbrimplantmaterialothers"></div>
</div>

<div id="implantvolumeSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Volume/Size of the Impant:</legend><input type="number" id="volume_size_of_implant" name="ifbr-implant-volume">
    </div>
</div>

<div id="implantslingSection" class="form-section">
    <h3>📋 Implant Sling Details:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="implant_sling_details" name="ifbr_implant_sling_details" value="non_sling_conventional"> Non-Sling Conventional IBRS</label>
        <label><input type="radio" id="implant_sling_details" name="ifbr_implant_sling_details" value="sling_alds"> Sling ALDS</label>
        <label><input type="radio" id="implant_sling_details" name="ifbr_implant_sling_details" value="a_alds"> A-ALDS</label>
        <label><input type="radio" id="implant_sling_details" name="ifbr_implant_sling_details" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="implant_sling_details" name="ifbr_implant_sling_details" value="not_applicable">Not Applicable </label></div>
</div>
<h1 id="mastectomy+reconstruction" style="text-align: center; font-family: 'Georgia', serif;">Mastectomy & Total Reconstruction Form</h1>
<div id="icgdoneSection" class="form-section">
    <h3>% Percentage Perfusion with ICG done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_done" value="yes">Yes</label>
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_done" value="no">No</label>
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_done" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_done" value="not_applicable">Not Applicable </label> </div><br>
        <div class="input-legend-pair"><legend>% If Yes Perfusion Percentage :</legend><input type="text" id="perfusion_percentage" name="icg-status"></div>
</div>

<div id="incisiontypeSection" class="form-section">
    <h3>🔎 Type of Incision:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Inframmary mammary fold incision"> Inframmary Mammary Fold Incision</label>
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Wise Pattern"> Wise Pattern</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Lateral Fold"> Lateral Fold / Lateral Crease</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Transverse Oblique"> Transverse Oblique</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Circum Areolar Margin"> Circum Areolar (At Areolar Margin)</label>
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Oblique Supra"> Oblique with Supra-areolar</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Circum Areolar Away"> Circum Areolar (Away From Margin)</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Radial"> Radial</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Oblique"> Oblique</label>
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Vertical Scar"> Vertical Scar</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Axillary"> Axillary</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="Others"> Others</label> 
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_incision" name="incision_type" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="enter_the_data_if_any_other_incision_is_given" name="incision_type_others"></div>
</div>

<div id="contralateralsymmetrisationSection" class="form-section">
    <h3>🔎 Type of Contralateral Symmetrisation Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="Implant"> Implant</label>
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="Reduction Mammoplasty"> Reduction Mammoplasty</label> 
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="Mastopexy"> Mastopexy</label> 
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="None"> None</label> 
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="others">Others</label> 
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="symmetry_surgery" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="contralateral_symmetrisation_surgery_others" name="contralateral_symmetrisation_surgery-others"></div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="tissuespecimenremovedSection" class="form-section measurement-card">
        <legend>⚖️ Weight/ Volume of Tissue Specimen removed (gms/cc):</legend>
        <input type="text" name="tissue_volume_removed" id="wt_vol_of_tissue_specimen_removedgms_cc" placeholder="Type Here">
    </div></div>

<div id="techniqueusedSection" class="form-section">
    <h3>🔎 Technique used (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="technique_used_bwot" name="technique" value="Uni Pedicle"> Uni Pedicle</label>
        <label><input type="radio" id="technique_used_bwot" name="technique" value="Dual Pedicle"> Dual Pedicle</label>
        <label><input type="radio" id="technique_used_bwot" name="technique" value="Round Block Technique"> Round Block Technique</label>
        <label><input type="radio" id="technique_used_bwot" name="technique" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="technique_used_bwot" name="technique" value="not_applicable">Not Applicable </label></div>
</div>

<div id="skinincisionSection" class="form-section">
    <h3>🔎 Skin Incision (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Inframammary"> Inframammary Fold Incision</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Wise Pattern"> Wise Pattern</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Lateral Fold"> Lateral Fold / Lateral Crease</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Transverse Oblique"> Transverse Oblique</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Circum Areolar Margin"> Circum Areolar (At Areolar Margin)</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Oblique Supra"> Oblique with Supra-areolar</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Circum Areolar Away"> Circum Areolar (Away From Margin)</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Radial"> Radial</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Oblique"> Oblique</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Vertical Scar"> Vertical Scar</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Axillary"> Axillary</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="Others"> Others</label> 
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="skin_incision_others" name="skin-incision-others"></div>
    </div>

<div id="pedicileusedSection" class="form-section">
    <h3>🔎 Pedicle used (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="IL-NAC"> IL-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="ILCP-NAC"> ILCP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="ILP-NAC"> ILP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="IMP-NAC"> IMP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="IP-NAC"> IP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="LP-NAC"> LP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="MP-NAC"> MP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="SLP-NAC"> SLP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="SMP-NAC"> SMP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="SP-NAC"> SP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used" value="not_applicable">Not Applicable </label></div>
</div>

<div id="nippleareolacomplexSection" class="form-section">
    <h3>📋 Nipple Areola Complex (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nipple_areola_complex_bwot" name="nippleareola_complex" value="nac_graft">NAC Graft</label>
        <label><input type="radio" id="nipple_areola_complex_bwot" name="nippleareola_complex" value="re_positioning">Re-positioning</label> 
        <label><input type="radio" id="nipple_areola_complex_bwot" name="nippleareola_complex" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nipple_areola_complex_bwot" name="nippleareola_complex" value="not_applicable">Not Applicable </label></div>
</div>

<div id="drainsusedSection" class="form-section">
    <h3>📋 Drains used (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="yes">Yes</label>
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="no">No</label>  
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="not_applicable">Not Applicable </label></div>
</div>
<h1 id="prophylacticcontralateralmastectomy" style="text-align: center; font-family: 'Georgia', serif;">Prophylactic Contralateral Mastectomy</h1>
<div id="mastectomySection" class="form-section">
    <h3>🔎 Type of Mastectomy:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="mrm"> MRM</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="nac_sparing"> NAC Sparing</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="simple_mastectomy"> Simple Mastectomy</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="skin_sparing"> Skin Sparing</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="skin_reducing"> Skin Reducing</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="salvage_mastectomy"> Salvage Mastectomy</label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="pm_type_of_mastectomy" name="mastectomy_type" value="not_applicable">Not Applicable </label></div>
    </div>

<div id="breastsizeSection" class="form-section">
    <h3>🔎 Breast Size:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="extra small"> Extra Small</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="small"> Small</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="medium"> Medium</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="large"> Large</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="xl"> XL</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="xxl"> XXL</label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="pm_breast_size_sx" name="breast_size" value="not_applicable">Not Applicable </label></div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="mastumorWeightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Tissue Removed(gms):</legend>
        <input type="text" name="weight_of_tissue_removed_mas" id="pm_wt_of_tumor_tissue_removed_gms" placeholder="eg.150">
    </div>
    <div id="mastissueVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tissue Specimen Removed(cms):</legend>
        <input type="text" name="volume_of_tissue_specimen_removed_mas" id="pm_vol_of_tissue_specimen_removed_cms_sx" placeholder="eg.250">
    </div>
    </div>

    <div id="otherdetailsSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Other Details :</legend><input type="text" name="other-details" id="pm_other_details">
    </div>
</div>
<h2 id="bcs+mastectomy+reconstruction" style="text-align: center; font-family: 'Georgia', serif;">BCS, Mastectomy & Total Reconstruction</h2>
<h2 style="text-align: center; font-family: 'Georgia', serif;">Nodes / Frozen Section</h2>

<div class="form-section">
    <h3>🔬 Nodes Palpable:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_palpable" name="Nodes_palpable" value="yes">Yes</label>
        <label><input type="radio" id="nodes_palpable" name="Nodes_palpable" value="no">No</label> 
        <label><input type="radio" id="nodes_palpable" name="Nodes_palpable" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_palpable" name="Nodes_palpable" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>👩‍⚕️ Sentinel Lymph Node Biopsy Guided by:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="palpation"> Palpation</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="usg"> USG Guided</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="marker"> Marker Guided - TAD</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="stryker"> Stryker Camera Guided</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="blue_dye"> Blue Dye</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="gamma_probe"> Radioisotope Guided (Gamma Probe)</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="slnb_guided" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Sample sent for Frozen Biopsy:</legend><input type="text" name="frozen_biopsy" id="sample_sent_for_frozen_biopsy">
    </div>
</div>

<div class="form-section">
    <h3>🔬 Nodes FNAC done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac" value="yes">Yes</label>
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac" value="no">No</label> 
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🔬 Nodes FNAC Status:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="positive">Positive</label>
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="negative">Negative</label> 
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🔬 Nodes Excised:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="palpable_node">Palpable Node</label>
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="sentinel_node">Sentinel Node</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="axillary_node">Axillary Node</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="others">Others</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="nodes_excised_others" name="nodes-excised-others"></div>
    </div>

<div class="form-section">
    <h3>Nodes Excised:</h3>
    <table>
    <thead>
      <tr>
        <th>Nodes Excised</th>
        <th>No. of nodes excised</th>
        <th>No. of nodes positive</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Palpable Nodes</td>
        <td><input type="text" id="palpable_nodes_excised" name="palpable_nodes_excised" placeholder="eg. 3"></td>
        <td><input type="text" id="palpable_nodes_positive" name="palpable_nodes_positive" placeholder="eg. 1"></td>
      </tr>
      <tr>
        <td>Sentinel Nodes</td>
        <td><input type="text" id="number_of_sentinel_nodes_excised" name="sentinel_nodes_excised" placeholder="eg. 2"></td>
        <td><input type="text" id="number_of_sentinel_nodes_positive" name="sentinel_nodes_positive" placeholder="eg. 0"></td>
      </tr>
      <tr>
        <td>Axillary Nodes</td>
        <td><input type="text" id="number_of_axillary_nodes_excised" name="axillary_nodes_excised" placeholder="eg. 4"></td>
        <td><input type="text" id="number_of_positive_axillary_nodes" name="axillary_nodes_positive" placeholder="eg. 2"></td>
      </tr>
      <tr>
        <td>Others</td>
        <td><input type="text" id="others_no_of_nodes_excised" name="other_nodes_excised" placeholder="eg. 1"></td>
        <td><input type="text" id="others_no_of_nodes_positive" name="other_nodes_positive" placeholder="eg. 0"></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="form-section">
    <h3>🎚️ Levels of Lymph Nodes Excised:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="lymph_levels" value="I"> I</label>
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="lymph_levels" value="II"> II</label> 
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="lymph_levels" value="III"> III</label> 
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="lymph_levels" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="lymph_levels" value="not_applicable">Not Applicable </label></div>
    </div>

<div  class="form-section">
    <h3>🏷️ Method of Labelling Sentinel Node:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="icg"> ICG (Fluorescence)</label>
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="blue_dye"> Blue Dye</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="icg+blue dye"> ICG(Fluorescence) + Blue Dye</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="not_done"> Not Done</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="others"> Others</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="sentinel_label" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="sentinel_label_others" name="sentinel_label_others"></div>
</div>

<div class="form-section">
    <h3>💉 Drain Insertion:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="yes">Yes</label>
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="no">No</label> 
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>✔️ Specimen Mammography Done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammo" value="yes">Yes</label>
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammo" value="no">No</label> 
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammo" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammo" value="not_applicable">Not Applicable </label></div>
</div>

<h2 style="text-align: center; font-family: 'Georgia', serif;" id= "common">Malignant, Benign & Others (B/L Prophylactic or Cosmetic Surgery)</h2>
<h3 style="text-align: center; font-family: 'Georgia', serif;">Cosmetic Score</h3>

<div class="form-section">

    <h3>📋 Cosmetic Score - Left Breast:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="excellent"> Excellent (9–10)</label>
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="good"> Good (6–8)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="fair"> Fair (4–5)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="poor"> Poor (0–3)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_left" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>📋 Cosmetic Score - Right Breast:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="excellent"> Excellent (9–10)</label>
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="good"> Good (6–8)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="fair"> Fair (4–5)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="poor"> Poor (0–3)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_right" value="not_applicable">Not Applicable </label></div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🏥 Hospital Stay Duration (Days):</legend><input type="text" name="hospital_stay" id="hospital_stay_duration_days">
    </div>
</div>
<h2 style="text-align: center; font-family: 'Georgia', serif;">Complications</h2>

<div  class="form-section">
    <h3>📋 COMPLICATIONS:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complications" name="complication" value="yes">Yes</label>
        <label><input type="radio" id="complications" name="complication" value="no">No</label>
        <label><input type="radio" id="complications" name="complication" value="data_not_available">Data Not Available </label></div>
    </div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Complications Reported :</legend><input type="date" name="complcations-date" id="date_complcation">
    </div>
</div>

<div  class="form-section">
    <h3>🩺 Type of Post Surgery Complications:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="seroma">Seroma </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="minor_wound">Minor wound dehiscence </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="flap_necrosis">Flap Necrosis </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="haematoma">Haematoma </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="surgical_site_infection">Surgical Site Infection </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="delayed_wound_healing">Delayed Wound Healing </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="lymphoedema">Lymphoedema </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="nausea">Nausea </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="fever">Fever </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="pain">Pain </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="single_organ_dysfunction">Single Organ Dysfunction </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="multi_organ_dysfunction">Multi Organ Dysfunction </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="Others" id="othersCheckbox"> Others</label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="multiple_complications">Multiple Complications </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_complications" value="not_applicable">Not Applicable </label></div>
    </div>

<div class="form-section">
    <h3>📋 Post Surgery Complication Grade:</h3>
    <div>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade1">GRADE I - Any deviation from the normal postoperative course without the need for pharmacological treatment or surgical, endoscopic, and radiological interventions. This grade also includes wound infections opened at the bedside. ALLOWED THERAPIES INCLUDE: MEDICATIONS to reduce symptoms (such as nausea, fever, pain); ELECTROLYTES; PHYSIOTHERAPY.</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade2">GRADE II - Requiring pharmacological treatment with drugs other than such allowed for Grade I complications. Blood transfusions and total parenteral nutrition (TPN) are also included. TREATMENT CAN INCLUDE: BLOOD TRANSFUSIONS; IV IRON; TPN; ANTIBIOTICS.</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade3a">GRADE IIIa - Requiring surgical, endoscopic or radiological intervention. [Intervention not under general anesthesia]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade3b">GRADE IIIb - Requiring surgical, endoscopic or radiological intervention. [Intervention under general anesthesia]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade4a">GRADE IVa - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Single organ dysfunction (including dialysis)]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade4b">GRADE IVb - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Multi organ dysfunction]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade5">GRADE V - Death of a patient</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="not_applicable">Not Applicable </label></div>
    </div>

<div class="form-section">
    <h3>📋 Complication Category:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complication_category" name="complication_category" value="minor">Minor</label>
        <label><input type="radio" id="complication_category" name="complication_category" value="major">Major</label> 
        <label><input type="radio" id="complication_category" name="complication_category" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="complication_category" name="complication_category" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🩺 Treatment Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="treatment_type" name="treatment_type" value="surgical">Surgical</label>
        <label><input type="radio" id="treatment_type" name="treatment_type" value="non-surgical">Non-Surgical</label> 
        <label><input type="radio" id="treatment_type" name="treatment_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="treatment_type" name="treatment_type" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🩺 Treatment for Post Surgery Complication:</legend><input type="text" name="post-surgery-complication-treatment" id="treatment_for_post_surgery_complication">
    </div>
</div>

<div class="form-section">
    <h3>🩺 Re-Excision or immediate Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="re_excision_surgery" value="yes">Yes</label>
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="re_excision_surgery" value="no">No</label> 
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="re_excision_surgery" value="data_not_available">Data Not Available </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>📋 Comments:</legend><input type="text" name="comments_surgery" id="comments">
    </div>
</div>

</div>
          <button type="submit">Submit</button>
  </div>
</form>
    `,
    "Surgery_Bcs":`
     <form id="surgicalForm"  onsubmit="surgery_bcs(event)">
        <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
        <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">

        <div id="breasttumorclassificationSection" class="form-section">
    <h3>👩 Breast Tumor Classification:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="malignantlb">Malignant- Left Breast</label>
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="benignlb">Benign- Left Breast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="malignantrb">Malignant- RightBreast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="benignrb">Benign- RightBreast</label> 
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="breast_tumor_classification" name="breast_tumor_classification" value="not_applicable">Not Applicable </label></div>
    </div>

<h1 style="text-align: center; font-family: 'Georgia', serif;"> Breast Oncosurgery Details</h1>

<div id="hospitalSection" class="form-section">
    <h3>🏥 Hospital:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="jehangir_hospital">Jehangir Hospital</label>
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="ruby_hall_clinic">Ruby Hall Clinic</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="oyester&pearl">Oyester & Pearl</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="others">Others</label> 
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="hospital_oncosurgery" name="hospital" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="hospital_others" name="others"></div>
    </div>

    <div id="surgerydateSection" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Surgery:</legend><input type="date" name="surgery_date" id="surgery_date">
    </div>
</div>
<div id="anaesthetistnameSection" class="form-section">
    <div class="input-legend-pair">
        <legend>💉 Anaesthetist Name:</legend><input type="text" name="anaesthetist-name" id="anaesthetist_name">   
    </div>
</div>
<div id="diagnosisSection" class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Diagnosis:</legend><input type="text" name="diagnosis" id="diagnosis">
    </div>
</div>

<div id="pastbreastsurgicalhistorySection" class="form-section">
    <h3>📜 Past Breast Surgical History:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="past_breast_surgical_history" value="yes">Yes</label>
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="past_breast_surgical_history" value="no">No</label> 
        <label><input type="radio" id="oncosurgery_past_breast_surgical_history" name="past_breast_surgical_history" value="data_not_available">Data Not Available </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Yes Enter History Details:</legend><input type="text" id="past_breast_surgical_history_details" name="pastbreastsurgicalhistorydetails"></div>
</div>

<div id="sugerynotesSection" class="form-section">
    <div class="input-legend-pair">
        <legend>📋 Surgery Notes:</legend><input type="text" name="surgerynotes" id="surgery_notes">
    </div>
</div>

<div id="breastwithtumorSection" class="form-section">
    <h3>🩺 Breast with Tumor (Location of Lesion):</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="left">Left</label>
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="right">Right</label> 
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="breast_with_tumor_location_of_lesion" name="breast_with_tumor_location_of_lesion" value="not_applicable">Not Applicable </label></div>
</div>

<div id="breastwithouttumorSection" class="form-section">
    <h3>🩺 Breast without Tumor:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="left">Left</label>
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="right">Right</label> 
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="breast_without_tumor" name="breast_without_tumor" value="not_applicable">Not Applicable </label></div>
</div>

<div id="lesioncategorylocationSection" class="form-section">
    <h3>📍 Location of Lesion Category:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="unilateral">Unilateral</label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="bilateral">Bilateral</label> 
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="not_applicable">Not Applicable </label></div>
</div>

<div id="lesion1Section" class="form-section">
    <h3>📍 Lesion-1 Quadrant Loaction within the Breast:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="uoq">UOQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="uiq">UIQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="loq">LOQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="liq">LIQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="cq">CQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="uq">UQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="lq">LQ</label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="lesion_location_within_the_breast" name="lesion_location_within_the_breast" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="lesion2Section" class="form-section">
    <h3>📍 Lesion-2 Quadrant Loaction within the Breast:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="uoq">UOQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="uiq">UIQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="loq">LOQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="liq">LIQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="cq">CQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="uq">UQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="lq">LQ</label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="second_quadrant_lesion_location_within_the_breast" name="second_quadrant_lesion_location_within_the_breast" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="clockpositionlesion1Section" class="form-section">
    <h3>🕛 Clock Positon of Lesion-1:</h3>
    <div  class="form-section"><div class="input-legend-pair"><legend>Clock Position:</legend><input type="text" id="clock_position_lesion1" name="clock_position_lesion1" list="not-data"></div></div>
    <datalist id="not-data">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="clockpositionlesion2Section" class="form-section">
    <h3>🕛 Clock Positon of Lesion-2:</h3>
    <div  class="form-section"><div class="input-legend-pair"><legend>Clock Position:</legend><input type="text" id="clock_position_of_lesion_2" name="clock_position_of_lesion_2" list="not-data"></div></div>
    <datalist id="not-data">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="benigncasetypeSection" class="form-section">
    <h3>🔎 Type of Benign Case:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="fibroadenomas">Fibroadenomas</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="cysts">Cysts</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="intraductal_papilloma">Intraductal Papilloma</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="breast_abscess">Breast Abscess</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="duct_ectasia">Duct Ectasia</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="phyllodes_tumors">Phyllodes Tumors</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="fat_necrosis">Fat Necrosis</label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="mastitis">Mastitis</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="adenosis">Adenosis</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="hyperplasia">Hyperplasia(Ductal or Lobular)</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="others">Others</label> 
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_benign_case" name="benign_case_type" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="other_benign_case_type" name="benigncasetypeothers"></div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🩺 Type of Surgery:</legend><input type="text" name="_notes" id="type_of_surgery" list="opt">
        <datalist id="opt"><option value="BCS"></datalist>
    </div>
</div>

<div id="surgeryclassificationSection" class="form-section">
    <h3>🔎 Surgery Classification:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="conventional-simple_lumpectomy">Conventional - Simple Lumpectomy</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="oncoplastic-level1volumedisplacement">Oncoplastic-level-1 Volume Displacement</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="oncoplastic-level2volumedisplacement">Oncoplastic-level-2 Volume Displacement</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="oncoplastic-level3volumereplacement">Oncoplastic-level-3 Volume Replacement</label> 
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="surgery_classification" name="surgery_classification" value="not_applicable">Not Applicable </label></div>
</div>

<div id="typeofbcsSection" class="form-section">
        <h3>🔎 Type of BCS:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="bcs_type" name="bcs_type" value="conventional_surgery">Conventional Surgery </label>
            <label><input type="radio" id="bcs_type" name="bcs_type" value="oncoplastic_surgery">Oncoplastic Surgery </label>
            <label><input type="radio" id="bcs_type" name="bcs_type" value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="bcs_type" name="bcs_type" value="not_applicable">Not Applicable </label></div>
    </div>

    <h1 style="text-align: center; font-family: 'Georgia', serif;">Conventional Surgery</h1>

    <div id="conventionalsurgerytypeSection" class="form-section">
    <h3>🔎 Type of Conventional Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_conventional_surgery" name="conventional_surgery_type" value="simple_conservation">Simple Conservation/Lumpectomy</label>
        <label><input type="radio" id="type_of_conventional_surgery" name="conventional_surgery_type" value="others">Others</label> 
        <label><input type="radio" id="type_of_conventional_surgery" name="conventional_surgery_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_conventional_surgery" name="conventional_surgery_type" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="other_conventional_surgery_type" name="conventional_surgery_type_others"></div>
    </div>

    <div id="measurementsCardGroup" class="card-group">
    <div id="tumorWeightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Tumor Tissue Removed(gms):</legend>
        <input type="text" name="weight_of_tumor_tissue_removed_cs" id="weight_of_tumor_tissue_removed_cs" placeholder="eg.150">
    </div>
    <div id="tissueVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tissue Specimen Removed(cms):</legend>
        <input type="text" name="volume_of_tissue_specimen_removed_cs" id="volume_of_tissue_specimen_removed_cs" placeholder="eg.250">
    </div>
    <div id="tumorVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tumor Removed(cms):</legend>
        <input type="text" name="volume_of_tumor_removed_cs" id="volume_of_tumor_removed_cs" placeholder="eg.100">
    </div>
    </div>

    
    <h1 style="text-align: center; font-family: 'Georgia', serif;">Oncoplastic Sugery</h1>

    <div id="oncoplasticsurgerytypeSection" class="form-section">
    <h3>🔎 Type of Oncoplastic Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="chatterjee_classification" name="oncoplastic_surgery_type" value="level1">Volumne Displacement- Level 1(Local tissue rearrangement)</label>
        <label><input type="radio" id="chatterjee_classification" name="oncoplastic_surgery_type" value="level2">Volumne Displacement- Level 2(Therapeutic Mammoplasty)</label> 
        <label><input type="radio" id="chatterjee_classification" name="oncoplastic_surgery_type" value="level3">Volumne Replacement- Level 3(Perforator Flap:miniLD)</label> 
        <label><input type="radio" id="chatterjee_classification" name="oncoplastic_surgery_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="chatterjee_classification" name="oncoplastic_surgery_type" value="not_applicable">Not Applicable </label></div>
    </div>

    <div id="breastSizeSection" class="form-section">
        <h3>🔎 Breast Size:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="extra small">Extra Small </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="small">Small </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="medium">Medium </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="large">Large</label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="xl">XL </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="xxl">XXL </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="oncoplastic_breast_sx" name="oncoplastic_breast_size" value="not_applicable">Not Applicable </label></div>
    </div>
    
    <div id="tumorRatioSection" class="form-section">
        <h3>🔎 Tumor-Breast Ratio:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="tumor_breast_ratio_sx" name="tumor_breast_ratio" value="low">Low </label>
            <label><input type="radio" id="tumor_breast_ratio_sx" name="tumor_breast_ratio" value="medium">Medium </label>
            <label><input type="radio" id="tumor_breast_ratio_sx" name="tumor_breast_ratio" value="high">High</label>
            <label><input type="radio" id="tumor_breast_ratio_sx" name="tumor_breast_ratio" value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="tumor_breast_ratio_sx" name="tumor_breast_ratio" value="not_applicable">Not Applicable </label></div>
    </div>

    <div id="ptosisSection" class="form-section">
        <h3>🔬 Ptosis:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="no_ptosis">No Ptosis</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="grade1">Grade I</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="grade2">Grade II</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="grade3">Grade III</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="pseudoptosis">Pseudoptosis</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="parenchymal maldistribution">Parenchymal Maldistribution</label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic"value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="ptosis_sx" name="ptosis_oncoplastic" value="not_applicable">Not Applicable </label></div>
    </div>

    <div id="cavitySizeSection" class="form-section">
        <legend>🧪 Assessment of Volume to be Replaced (Anticipated Cavity Size):</legend><input type="text" name="assessment_of_volume" id="assessment_of_volume_to_be_replaced">
    </div>

    <div id="resectionTypeSection" class="form-section">
        <h3>🔎 Type of Resection:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Lumpectomy">Lumpectomy</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Quadrantectomy/wedge Resection">Quadrantectomy/wedge Resection</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Extreme Resection">Extreme Resection</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Resection of MF Tumor">Resection of MF Tumor</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Resection of MC Tumor">Resection of MC Tumor</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Extensive DCIS(eDCIS)">Extensive DCIS(eDCIS)</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="Extended Resection">Extended Resection</label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="type_of_resection" name="type_of_resection" value="not_applicable">Not Applicable </label></div>
    </div>

    <div id="resectionguidanceSection" class="form-section">
        <h3>👤 Resection Guided By:</h3>
        <div id="rearrangementOptionsContainer" class="radio-columns">
            <label><input type="radio" id="resection_guided_by" name="resection_guidance" value="usg_guided">USG Guided</label>
            <label><input type="radio" id="resection_guided_by" name="resection_guidance" value="wire_guided">Wire Guided</label>
            <label><input type="radio" id="resection_guided_by" name="resection_guidance" value="icg_guided">ICG Guided</label>
            <label><input type="radio" id="resection_guided_by" name="resection_guidance" value="data_not_available">Data Not Available </label>
            <label><input type="radio" id="resection_guided_by" name="resection_guidance" value="not_applicable">Not Applicable </label></div>
    </div>

 <div id="measurementsCardGroup" class="card-group">
    <div id="tumorWeightSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Tumor Tissue Removed(gms):</legend>
        <input type="text" name="weight_of_tumor_tissue_removed" id="weight_of_tumor_tissue_removed_os" placeholder="eg.150">
    </div>
    <div id="tissueVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tissue Specimen Removed(cms):</legend>
        <input type="text" name="volume_of_tissue_specimen_removed" id="volume_of_tissue_specimen_removed_os" placeholder="eg.250">
    </div>
    <div id="tumorVolumeSection" class="form-section measurement-card">
        <legend>🧪 Volume of Tumor Removed(cms):</legend>
        <input type="text" name="volume_of_tumor_removed" id="volume_of_tumor_removed_os" placeholder="eg.100">
    </div>
</div>

<h1 style="text-align: center; font-family: 'Georgia', serif;">🧪 Volume Displacement- Level 1(Local Tissue Rearrangement)</h1>

<div id="tissueRearrangementSection" class="form-section">
    <h3>🔎 Type of Local Tissue re-arrangement:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="simple_oncoplastic_closure/approximation">Simple Oncoplastic closure/approximation</label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="grisotti_flap">Grisotti Flap</label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="round_block_technique">Round Block Technique</label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="batwing_mastopexy">Batwing Mastopexy</label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="others">Others</label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_local_tissue_rearrangement" name="type_of_local_tissue_rearrangement" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="other_type_of_local_tissue" name="others"></div>
</div>

<h1 style="text-align: center; font-family: 'Georgia', serif;">🧪 Volume Displacement- Level 2(Therapeutic Mammoplasty)</h1>
<div id="tmtypeSection" class="form-section">
    <h3>🔎 Type of TM:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_tm" name="tm_type" value="simple">Simple</label>
        <label><input type="radio" id="type_of_tm" name="tm_type" value="complex">Complex</label>
        <label><input type="radio" id="type_of_tm" name="tm_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_tm" name="tm_type" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="planSection" class="form-section">
    <h3>💡 Plan:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="plan" name="plan" value="wise_plan">Wise Plan</label>
        <label><input type="radio" id="plan" name="plan" value="vertical_scar">Vertical Scar</label>
        <label><input type="radio" id="plan" name="plan" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="plan" name="plan" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="nacgraftSection" class="form-section">
    <h3>🔬 NAC Graft:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nac_graft" name="nac_graft" value="yes">Yes</label>
        <label><input type="radio" id="nac_graft" name="nac_graft" value="no">No</label>
        <label><input type="radio" id="nac_graft" name="nac_graft" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nac_graft" name="nac_graft" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="techniqueusedSection" class="form-section">
    <h3>🔎 Technique Used (Breast with Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="technique_used_bwt" name="technique_used_l2" value="uni pedicle">Uni Pedicle</label>
        <label><input type="radio" id="technique_used_bwt" name="technique_used_l2" value="dual pedicle">Dual Pedicle</label> 
        <label><input type="radio" id="technique_used_bwt" name="technique_used_l2" value="round block technique">Round Block Technique</label> 
        <label><input type="radio" id="technique_used_bwt" name="technique_used_l2" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="technique_used_bwt" name="technique_used_l2" value="not_applicable">Not Applicable </label></div>
</div>

<div id="simplepedicletypeSection" class="form-section">
    <h3>🔎 Simple Pedicle Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="lower">Lower</label>
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="superior">Superior</label>
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="superio-medial">Superio-Medial</label>
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="lateral">Lateral</label>
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="simple_pedicle_type" name="simple_pedicle_type" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="complextumorfilledtypeSection" class="form-section">
    <h3>🔎 Complex Tumor Filled Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complex_tumor_filled_type" name="complex_tumor_filled_type" value="extended_primary_pedicle">Extended Primary Pedicle</label>
        <label><input type="radio" id="complex_tumor_filled_type" name="complex_tumor_filled_type" value="secondary_pedicle">Secondary Pedicle</label>
        <label><input type="radio" id="complex_tumor_filled_type" name="complex_tumor_filled_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="complex_tumor_filled_type" name="complex_tumor_filled_type" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="complexprimarypedicletypeSection" class="form-section">
    <h3>🔎 Complex Primary Pedicle Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="superior_pedicle">Superior Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="inferior_pedicle">Inferior Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="superio-medial_pedicle">Superio-Medial Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="inferior_medial_&_lateral_pedicle">Inferior Medial & Lateral Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="lateral_pedicle">Lateral Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="inferior_medial_pedicle">Inferior Medial Pedicle</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="central_mound">Central Mound</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="others">Others</label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="complex_pri_pedicle_type" name="type_of_complex_primary_pedicle" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="complex_primary_others" name="others"></div>
</div>

<div id="complexsecondarypedicletypeSection" class="form-section">
    <h3>🔎 Complex secondary Pedicle Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="superior_pedicle">Superior Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="inferior_pedicle">Inferior Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="superio-medial_pedicle">Superio-Medial Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="inferior_lateral_&_medial_pedicle">Inferior lateral & Medial Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="inferior_lateral_pedicle">Inferior Lateral Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="inferior_medial_pedicle">Inferior Medial Pedicle</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="central_mound">Central Mound</label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="others">Others</label> 
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="complex_sec_pedicle_type" name="type_of_complex_secondary_pedicle" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="complex_secondary_others" name="others"></div>
</div>

<div id="nippleareolacomplexSection" class="form-section">
    <h3>🔎 Nipple Areola Complex (Breast with Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nipple_aerola_complex_bwt" name="nipple_areola_complex_bwt" value="nac graft">NAC Graft</label>
        <label><input type="radio" id="nipple_aerola_complex_bwt" name="nipple_areola_complex_bwt" value="re-positioning">Re-Positioning</label> 
        <label><input type="radio" id="nipple_aerola_complex_bwt" name="nipple_areola_complex_bwt" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nipple_aerola_complex_bwt" name="nipple_areola_complex_bwt" value="not_applicable">Not Applicable </label></div>
</div>

 <div id="measurementsCardGroup" class="card-group">
    <div id="sternalnotchnippledistanceSection" class="form-section measurement-card">
        <legend>🔎 Sternal Notch to Nipple Distance(cms):</legend>
        <input type="text" name="sternal_notch _nipple _distance" id="sternal_notch_to_nipple_distance_cms_sx" placeholder="eg.250">
    </div>
</div>

<div id="reductionmammoplastySection" class="form-section">
    <h3>🔎 Reduction Mammoplasty (Breast withhout Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="reduction_mammoplasty_for_breast_without_tumor" name="reduction_mammoplasty" value="yes">Yes</label>
        <label><input type="radio" id="reduction_mammoplasty_for_breast_without_tumor" name="reduction_mammoplasty" value="no">No</label>
        <label><input type="radio" id="reduction_mammoplasty_for_breast_without_tumor" name="reduction_mammoplasty" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="reduction_mammoplasty_for_breast_without_tumor" name="reduction_mammoplasty" value="not_applicable">Not Applicable </label>
    </div>
</div>


<div id="techniqueusedSection" class="form-section">
    <h3>🔎 Technique Used(Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="technique_used_bwot" name="technique_used_l2_bwtt" value="uni_pedicle"> Uni Pedicle</label>
        <label><input type="radio" id="technique_used_bwot" name="technique_used_l2_bwtt" value="dual_pedicle"> Dual Pedicle</label>
        <label><input type="radio" id="technique_used_bwot" name="technique_used_l2_bwtt" value="round_block"> Round Block Technique</label>
        <label><input type="radio" id="technique_used_bwot" name="technique_used_l2_bwtt" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="technique_used_bwot" name="technique_used_l2_bwtt" value="not_applicable">Not Applicable </label></div>
</div>

<div id="skinincisionSection" class="form-section">
    <h3>🔬 Skin Incision (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="inframammary_fold"> Inframmary Mammary Fold Incision</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="vertical_mammoplasty"> Vertical Mammoplasty</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="lateral_fold"> Lateral Fold/ Lateral Crease</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="wise_pattern"> Wise Pattern</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="circum_areolar_margin"> Circum Areolar (At Areolar Margin)</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="vertical_small_scar"> Vertical Small Scar</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="circum_areolar_away"> Circum Areolar (Away From Margin)</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="axillary"> Axillary</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="others"> Others</label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="skin_incision_bwot" name="skin_incision_bwot" value="not_applicable">Not Applicable </label></div>
    </div>

<div id="pedicleusedSection" class="form-section">
    <h3>🔎 Pedicle Used (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="il_nac"> IL-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="ilcp_nac"> ILCP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="ilp_nac"> ILP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="imp_nac"> IMP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="ip_nac"> IP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="lp_nac"> LP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="mp_nac"> MP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="slp_nac"> SLP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="smp_nac"> SMP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="sp_nac"> SP-NAC</label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="pedicle_used_bwot" name="pedicle_used_bwot" value="not_applicable">Not Applicable </label></div>
</div>

<div id="nippleaerolacomplexSection" class="form-section">
    <h3>🔎 Nipple Areola Complex (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nipple_aerola_complex_bwot" name="nac_no_tumor" value="nac_graft"> NAC Graft</label>
        <label><input type="radio" id="nipple_aerola_complex_bwot" name="nac_no_tumor" value="repositioning"> Re-positioning</label>
        <label><input type="radio" id="nipple_aerola_complex_bwot" name="nac_no_tumor" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nipple_aerola_complex_bwot" name="nac_no_tumor" value="not_applicable">Not Applicable </label></div>
</div>

<div id="drainsusedSection" class="form-section">
    <h3>🔎 Drains Used (Breast without Tumor):</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="yes"> Yes</label>
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="no"> No</label> 
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="drains_used_bwot" name="drains_used" value="not_applicable">Not Applicable </label></div>
</div>

<h2 style="text-align: center; font-family: 'Georgia', serif;">🧪 Volume Replacement- Level 3 (Perforator Flap;miniLD)</h2>

<div id="pfusedtypeSection" class="form-section">
    <h3>🔎 Type of PF Used:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="thoraco_epigastric_flap">Thoraco-Epigastric Flap</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="licap">LICAP</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="aicap">AICAP</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="micap">MICAP</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="ltap">LTAP</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="tdap">TDAP</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="dual_flap">Dual Flap</label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="multiple_flap">Multiple/Combination Flap</label> 
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="type_of_pf_used" name="pf_used_type" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Dual Flap, Specify:</legend><input type="text" id="dual_flap" name="dual_flap"></div>
    <div class="input-legend-pair"><legend>🔎 If Multiple/Combination Flap, Specify:</legend><input type="text" id="multiple_flap" name="multiple_flap"></div>
</div>

 <div id="measurementsCardGroup" class="card-group">
    <div id="numberofflapsSection" class="form-section measurement-card">
        <legend>🔎 Number of Flaps:</legend>
        <input type="text" name="number_of_flaps" id="no_of_flaps" placeholder="Enter here">
    </div>
    <div id="numberofperforatorsusedSection" class="form-section measurement-card">
        <legend>🔎 Number of Perforators Used:</legend>
        <input type="text" name="number_of_perforators" id="no_of_perforators_used" placeholder="Enter here">
    </div>
</div>

<div id="single/multiplearterialflapSection" class="form-section">
    <h3>🔎 Single/Multiple Arterial Flap:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="single_arterial_flap_multiple_arterial_flap" name="s_m_arterial_flap" value="single">Single</label>
        <label><input type="radio" id="single_arterial_flap_multiple_arterial_flap" name="s_m_arterial_flap" value="multiple">Multiple</label>
        <label><input type="radio" id="single_arterial_flap_multiple_arterial_flap" name="s_m_arterial_flap" value="data_not_available">Data Not Available</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
    <div id="sizeofflapSection" class="form-section measurement-card">
        <legend>🔎 Size of Flaps(cms):</legend>
        <input type="text" name="size_of_flaps" id="size_of_flaps_cms" placeholder="Enter here">
    </div>
    <div id="weightofflapSection" class="form-section measurement-card">
        <legend>⚖️ Weight of Flap(gms):</legend>
        <input type="text" name="weight_of_flap" id="weight_of_flap_gms" placeholder="Enter here">
    </div>
</div>

<div id="flapvascularityassessedSection" class="form-section">
    <h3>👤 Flap Vascularity Assessed By:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="flap_vascularity_assessed_by" name="flap_vascularity_assessed_by" value="icg">ICG</label>
        <label><input type="radio" id="flap_vascularity_assessed_by" name="flap_vascularity_assessed_by" value="others">Others</label> 
        <label><input type="radio" id="flap_vascularity_assessed_by" name="flap_vascularity_assessed_by" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="flap_vascularity_assessed_by" name="flap_vascularity_assessed_by" value="not_applicable">Not Applicable </label>
    </div><br>
    <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="flap_vascularity_others" name="flap_vascularity_others"></div>
</div>

<div id="flapassessmentSection" class="form-section">
    <h3>🔬 Flap Assessment:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="flap_assessment" name="flap_assessment" value="good">Good</label>
        <label><input type="radio" id="flap_assessment" name="flap_assessment" value="poor">Poor</label>
        <label><input type="radio" id="flap_assessment" name="flap_assessment" value="fair">Fair</label>
        <label><input type="radio" id="flap_assessment" name="flap_assessment" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="flap_assessment" name="flap_assessment" value="not_applicable">Not Applicable </label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div id="nippletumordistanceSection" class="form-section measurement-card">
        <legend>🔎 Tumor Distance Fron Nipple:</legend>
        <input type="text" name="nipple_tumor_distance" id="tumor_distance_from_nipple_sx" placeholder="Enter here">
</div>
<div id="lowerquadranttumordistanceSection" class="form-section measurement-card">
        <legend>🔎 Distance from im crease lower quadrant tumor:</legend>
        <input type="text" name="lower_quadrant_tumor_distance" id="distance_from_im_crease_lower_quadrant_tumor_sx" placeholder="Enter here">
</div></div>

<div id="skintetheringSection" class="form-section">
    <h3>🔬 Skin Tethering:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="skin_tethering_sx" name="tethering_skin" value="yes">Yes</label>
        <label><input type="radio" id="skin_tethering_sx" name="tethering_skin" value="no">No</label> 
        <label><input type="radio" id="skin_tethering_sx" name="tethering_skin" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="skin_tethering_sx" name="tethering_skin" value="not_applicable">Not Applicable </label></div>
</div>

<div id="nippleaerolacomplexSection" class="form-section">
        <legend>🔎 Other PF surgery details:</legend>
        <input type="text" name="other_pf_surgery_details" id="other_pf_sx_details" placeholder="Enter here">
</div>

<h2 style="text-align: center; font-family: 'Georgia', serif;">Conventional & Oncoplastic Surgery</h2>

<div class="form-section">
    <h3>% Percentage Perfusion with ICG done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_perf" value="yes">Yes</label>
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_perf" value="no">No</label> 
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_perf" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="percentage_perfusion_with_icg_done" name="icg_perf" value="not_applicable">Not Applicable </label></div>
        <div class="input-legend-pair"><legend>% If Yes Percentage Perfusion:</legend><input type="text" id="perfusion_percentage" name="percentage-perfusion"></div>
</div>

<div class="form-section">
    <h3>🔎 Type of Incision:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="inframammary">Inframammary Mammary Fold Incision</label>
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="vertical_mammo">Vertical Mammoplasty</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="lateral_fold">Lateral Fold / Lateral Crease</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="wise_pattern">Wise Pattern</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="circ_areolar_margin">Circum Areolar (At Areolar Margin)</label>
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="vertical_small_scar">Vertical Small Scar</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="circ_areolar_away">Circum Areolar (Away From Margin)</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="axillary">Axillary</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="others">Others</label> 
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_incision" name="type_of_incision" value="not_applicable">Not Applicable </label></div>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="enter_the_data_if_any_other_incision_is_given" name="incision-type-others"></div>
    </div>

<div class="form-section">
    <h3>🔎 Type of Contralateral Symmetrisation Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="implant"> Implant</label>
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="reduction"> Reduction Mammoplasty</label> 
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="mastopexy"> Mastopexy</label>        
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="others">Others</label>
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="none">None</label>
        <label><input type="radio" id="type_of_contralateral_symmetrisation_surgery" name="type_of_contralateral_symmetrisation_surgery" value="data_not_available">Data Not Available </label></div><br>
        <div class="input-legend-pair"><legend>🔎 If Others Specify:</legend><input type="text" id="type_of_contralateral_symmetrisation_others" name="symmetry-surgery-others"></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>⚖️ Weight/ Volume of Tissue Specimen removed (gms/cc):</legend><input type="text" name="tissue-weight" id="wt_vol_of_tissue_specimen_removed_gms_cc">
    </div>
</div>

<h2 id="bcs+mastectomy+reconstruction" style="text-align: center; font-family: 'Georgia', serif;">BCS, Mastectomy & Total Reconstruction</h2>
<h2 style="text-align: center; font-family: 'Georgia', serif;">Nodes / Frozen Section</h2>

<div class="form-section">
    <h3>🔬 Nodes Palpable:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_palpable" name="nodes_palpable" value="yes">Yes</label>
        <label><input type="radio" id="nodes_palpable" name="nodes_palpable" value="no">No</label> 
        <label><input type="radio" id="nodes_palpable" name="nodes_palpable" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_palpable" name="nodes_palpable" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>👩‍⚕️ Sentinel Lymph Node Biopsy Guided by:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="palpation"> Palpation</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="usg"> USG Guided</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="marker"> Marker Guided - TAD</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="stryker"> Stryker Camera Guided</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="blue_dye"> Blue Dye</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="gamma_probe"> Radioisotope Guided (Gamma Probe)</label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="sentinel_lymph_node_biopsy_guided_by" name="sentinel_lymph_node_biopsy_guided_by" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🔎 Sample sent for Frozen Biopsy:</legend><input type="text" name="frozen_biopsy" id="sample_sent_for_frozen_biopsy">
    </div>
</div>

<div class="form-section">
    <h3>🔬 Nodes FNAC done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac_done" value="yes">Yes</label>
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac_done" value="no">No</label> 
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac_done" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_fnac_done" name="nodes_fnac_done" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🔬 Nodes FNAC Status:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="positive">Positive</label>
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="negative">Negative</label> 
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="nodes_fnac_status" name="nodes_fnac_status" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🔬 Nodes Excised:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="palpable_node">Palpable Node</label>
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="sentinel_node">Sentinel Node</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="axillary_node">Axillary Node</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="others">Others</label> 
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="nodes_excised" name="nodes_excised" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="nodes_excised_others" name="nodes_excised_others"></div>
    </div>

<div class="form-section">
    <h3>Nodes Excised:</h3>
    <table>
    <thead>
      <tr>
        <th>Nodes Excised</th>
        <th>No. of nodes excised</th>
        <th>No. of nodes positive</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Palpable Nodes</td>
        <td><input type="text" id="palpable_nodes_excised" name="palpable_nodes_excised" placeholder="eg. 3"></td>
        <td><input type="text" id="palpable_nodes_positive" name="palpable_nodes_positive" placeholder="eg. 1"></td>
      </tr>
      <tr>
        <td>Sentinel Nodes</td>
        <td><input type="text" id="sentinel_nodes_excised" name="sentinel_nodes_excised" placeholder="eg. 2"></td>
        <td><input type="text" id="sentinel_nodes_positive" name="sentinel_nodes_positive" placeholder="eg. 0"></td>
      </tr>
      <tr>
        <td>Axillary Nodes</td>
        <td><input type="text" id="axillary_nodes_excised" name="axillary_nodes_excised" placeholder="eg. 4"></td>
        <td><input type="text" id="axillary_nodes_positive" name="axillary_nodes_positive" placeholder="eg. 2"></td>
      </tr>
      <tr>
        <td>Others</td>
        <td><input type="text" id="other_nodes_excised" name="other_nodes_excised" placeholder="eg. 1"></td>
        <td><input type="text" id="other_nodes_positive" name="other_nodes_positive" placeholder="eg. 0"></td>
      </tr>
    </tbody>
  </table>
</div>

<div class="form-section">
    <h3>🎚️ Levels of Lymph Nodes Excised:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="levels_of_lymph_nodes_excised" value="I"> I</label>
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="levels_of_lymph_nodes_excised" value="II"> II</label> 
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="levels_of_lymph_nodes_excised" value="III"> III</label> 
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="levels_of_lymph_nodes_excised" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="levels_of_lymph_nodes_excised" name="levels_of_lymph_nodes_excised" value="not_applicable">Not Applicable </label></div>
    </div>

<div  class="form-section">
    <h3>🏷️ Method of Labelling Sentinel Node:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="icg"> ICG (Fluorescence)</label>
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="blue_dye"> Blue Dye</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="icg+blue dye"> ICG(Fluorescence) + Blue Dye</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="not_done"> Not Done</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="others"> Others</label> 
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="method_of_labelling_sentinel_node" name="method_of_labelling_sentinel_node" value="not_applicable">Not Applicable </label></div><br>
        <div class="input-legend-pair"><legend>🔎If Others Specify:</legend><input type="text" id="sentinel_label_others" name="sentinel-label-others"></div>
</div>

<div class="form-section">
    <h3>💉 Drain Insertion:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="yes">Yes</label>
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="no">No</label> 
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="drain_insertion" name="drain_insertion" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>✔️ Specimen Mammography Done:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammography_done" value="yes">Yes</label>
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammography_done" value="no">No</label> 
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammography_done" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="specimen_mammography_done" name="specimen_mammography_done" value="not_applicable">Not Applicable </label></div>
</div>

<h2 style="text-align: center; font-family: 'Georgia', serif;">Malignant, Benign & Others (B/L Prophylactic or Cosmetic Surgery)</h2>
<h3 style="text-align: center; font-family: 'Georgia', serif;">Cosmetic Score</h3>

<div class="form-section">
    <h3>📋 Cosmetic Score - Left Breast:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="excellent"> Excellent (9–10)</label>
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="good"> Good (6–8)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="fair"> Fair (4–5)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="poor"> Poor (0–3)</label> 
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>📋 Cosmetic Score - Right Breast:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="excellent"> Excellent (9–10)</label>
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="good"> Good (6–8)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="fair"> Fair (4–5)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="poor"> Poor (0–3)</label> 
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" value="not_applicable">Not Applicable </label></div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🏥 Hospital Stay Duration (Days):</legend><input type="text" name="hospital_stay" id="hospital_stay_duration_days">
    </div>
</div>

<h2 style="text-align: center; font-family: 'Georgia', serif;">Complications</h2>

<div  class="form-section">
    <h3>📋 COMPLICATIONS:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complications" name="complications" value="yes">Yes</label>
        <label><input type="radio" id="complications" name="complications" value="no">No</label>
        <label><input type="radio" id="complications" name="complications" value="data_not_available">Data Not Available </label></div>
    </div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Complications Reported :</legend><input type="date" name="complcations-date" id="date_of_complications_reported">
    </div>
</div>

<div  class="form-section">
    <h3>🩺 Type of Post Surgery Complications:</h3>
    <div id="rearrangementOptionsContainer" class="checkbox-columns">
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="seroma">Seroma </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="minor_wound">Minor wound dehiscence </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="flap_necrosis">Flap Necrosis </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="haematoma">Haematoma </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="surgical_site_infection">Surgical Site Infection </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="delayed_wound_healing">Delayed Wound Healing </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="lymphoedema">Lymphoedema </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="nausea">Nausea </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="fever">Fever </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="pain">Pain </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="single_organ_dysfunction">Single Organ Dysfunction </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="multi_organ_dysfunction">Multi Organ Dysfunction </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="Others" id="othersCheckbox"> Others</label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="multiple_complications">Multiple Complications </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="type_of_post_surgery_complication" name="type_of_post_surgery_complication" value="not_applicable">Not Applicable </label></div>
    </div>

<div class="form-section">
    <h3>📋 Post Surgery Complication Grade:</h3>
    <div>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade1">GRADE I - Any deviation from the normal postoperative course without the need for pharmacological treatment or surgical, endoscopic, and radiological interventions. This grade also includes wound infections opened at the bedside. ALLOWED THERAPIES INCLUDE: MEDICATIONS to reduce symptoms (such as nausea, fever, pain); ELECTROLYTES; PHYSIOTHERAPY.</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade2">GRADE II - Requiring pharmacological treatment with drugs other than such allowed for Grade I complications. Blood transfusions and total parenteral nutrition (TPN) are also included. TREATMENT CAN INCLUDE: BLOOD TRANSFUSIONS; IV IRON; TPN; ANTIBIOTICS.</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade3a">GRADE IIIa - Requiring surgical, endoscopic or radiological intervention. [Intervention not under general anesthesia]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade3b">GRADE IIIb - Requiring surgical, endoscopic or radiological intervention. [Intervention under general anesthesia]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade4a">GRADE IVa - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Single organ dysfunction (including dialysis)]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade4b">GRADE IVb - Life-threatening complication (including those affecting the brain) requiring intensive care management. [Multi organ dysfunction]</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="grade5">GRADE V - Death of a patient</label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="data_not_available">Data Not Available </label>
        <label><input type="checkbox" id="post_surgery_complication_grade" name="post_surgery_complication_grade" value="not_applicable">Not Applicable </label></div>
    </div>

<div class="form-section">
    <h3>📋 Complication Category:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="complication_category" name="complication_category" value="minor">Minor</label>
        <label><input type="radio" id="complication_category" name="complication_category" value="major">Major</label> 
        <label><input type="radio" id="complication_category" name="complication_category" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="complication_category" name="complication_category" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🩺 Treatment Type:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="treatment_type" name="treatment_type" value="surgical">Surgical</label>
        <label><input type="radio" id="treatment_type" name="treatment_type" value="non-surgical">Non-Surgical</label> 
        <label><input type="radio" id="treatment_type" name="treatment_type" value="data_not_available">Data Not Available </label>
        <label><input type="radio" id="treatment_type" name="treatment_type" value="not_applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🩺 Treatment for Post Surgery Complication:</legend><input type="text" name="treatment_for_post_surgery_complication" id="treatment_for_post_surgery_complication">
    </div>
</div>

<div class="form-section">
    <h3>🩺 Re-Excision or immediate Surgery:</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="reexcision_or_immediate_resurgery" value="yes">Yes</label>
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="reexcision_or_immediate_resurgery" value="no">No</label> 
        <label><input type="radio" id="reexcision_or_immediate_resurgery" name="reexcision_or_immediate_resurgery" value="data_not_available">Data Not Available </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>📋 Comments:</legend><input type="text" name="comments_surgery" id="comments">
    </div>
</div>
        <div class="clinical_button">
            <button type="submit">Submit</button>
        </div>
</form>  
    `,
    "Surgery Histopathology":`
    <form id="surgicalForm">
<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🆔 SURGERY HISTOPATH ID</legend>
        <input type="number" name="surgery-histopath-id" id="sx_histopath_id" placeholder="Enter here">
</div>
<div class="form-section measurement-card">
        <legend>🆔 FOLLOW-UP ID</legend>
        <input type="number" name="follow-up-id" id="followup_id" placeholder="Enter here"></div>

<div class="form-section measurement-card">
        <legend>🧪 SURGERY-ID</legend>
        <input type="number" name="surgery-id" id="surgery_id" placeholder="Enter here">
</div>

<div class="form-section measurement-card">
        <legend>🏷️ PATIENT-ID</legend>
        <input type="number" name="patient-id" id="patient_id" placeholder="Enter here">
</div>

<div class="form-section measurement-card">
        <legend>🗂️ FILE NUMBER</legend>
        <input type="number" name="file-number" id="file_number" placeholder="Enter here">
</div>
<div class="form-section measurement-card">
        <legend>📅 SURGERY DATE</legend>
        <input type="date" name="surgery-date" id="surgery_date" placeholder="Enter here">
</div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>👤 Patient Name</legend><input type="text" name="patient-name" id="patient_name" placeholder="Enter Here">
    </div>
</div>

<div class="form-section">
    <h3>📍 Lesion Location</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="lesion_location" name="lesion_location" value="left">Left</label>
        <label><input type="radio" id="lesion_location" name="lesion_location" value="right">Right</label> 
        <label><input type="radio" id="lesion_location" name="lesion_location" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="lesion_location" name="lesion_location" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>📍 Location of Lesion category</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="unilateral">Unilateral</label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="bilateral">Bilateral</label> 
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="location_of_lesion_category" name="location_of_lesion_category" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
        <legend>🩺 Reason for Surgery</legend><input type="text" name="reason-for-surgery" id="reason_for_surgery"></div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🔎 Specimen Resection Size</legend>
        <input type="text" name="specimen-resection-size" id="specimen_resection_size" placeholder="Enter here" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>💧 Volume excised(cm)</legend>
        <input type="text" name="volume-excised-in-cm-bwot" id="volume_excised_in_cm_bwot" placeholder="Enter here" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔎 Margin Size</legend>
        <input type="text" name="margin-size" id="margin_size" placeholder="Eg.Anterior1.8cm" list="default_options">
</div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🧫 Closest Margin Specimen Name</legend><input type="text" name="closest-margin-specimen-name" id="closest_margin_specimen_name">
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🔎 Closest Margin Resected Distance</legend>
        <input type="text" name="closest-margin-resected-distance" id="closest_margin_resected_distance" placeholder="Eg. 0.2" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔎 Closest Margin Resected Distance Unit</legend>
        <input type="text" name="closest_margin_resected_distance_unit" id="closest_margin_resected_distance_unit" placeholder="Enter here" list="default_options">
</div></div>

<div class="form-section">
    <h3>🔎 Margin Postivity Frozen</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="margin_positivity_frozen" name="margin_positivity_frozen" value="yes">Yes</label>
        <label><input type="radio" id="margin_positivity_frozen" name="margin_positivity_frozen" value="no">No</label> 
        <label><input type="radio" id="margin_positivity_frozen" name="margin_positivity_frozen" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Frozen Involved Margin Name</legend><input type="text" name="frozen_involved_margin_name" id="frozen_involved_margin_name" list="default_options2">
    </div>
</div>

<div class="form-section">
    <h3>🧫 NAC Free Involved</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="nac_free_involved" name="nac_free_involved" value="nac_involved">NAC Involved</label>
        <label><input type="radio" id="nac_free_involved" name="nac_free_involved" value="nac_free">NAC Free</label> 
        <label><input type="radio" id="nac_free_involved" name="nac_free_involved" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 NAC Involved Type</legend><input type="text" name="nac-involved-type" id="nac_involved_type" list="default_options2">
        <datalist id="default_options2">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Revised Cut Margin Size</legend><input type="text" name="revised-cut-margin-size" id="revised_cut_margin_size" list="default_options">
    </div>
</div>

<div class="form-section">
    <div class="input-legend-pair">
        <legend>📝 Revised Margin Block Report</legend><input type="text" name="revised-margin-block-report" id="revised_margin_block_report" list="default_options">
    </div>
</div>

 <div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🔎 Surgery Block Report Tumor Size</legend>
        <input type="text" name="surgery-block-report-tumor-size" id="surgery_block_report_tumor_size" placeholder="Enter here" list="default_options1">
        <datalist id="default_options1">
        <option value="Data Not Available">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>🔎 Tumor Size Unit</legend>
        <input type="text" name="tumor-size-unit" id="tumor_size_unit" placeholder="Enter here" list="default_options1">
</div>
<div class="form-section measurement-card">
        <legend>🩺 Sugery Block Report Grade</legend>
        <input type="text" name="surgery-block-report-grade" id="surgery_block_report_grade" placeholder="Enter here" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🧫 Nottingham Score</legend>
        <input type="text" name="nottingham-score" id="nottingham_score" placeholder="Enter here" list="default_options">
</div></div>

<div class="form-section">
        <legend>🩺 Surgery Diagnosis</legend><input type="text" name="surgery-diagnosis" id="surgery_diagnosis" placeholder="Enter here" list="default_options1"><br><br>
        <legend>Comments</legend><input type="text" name="surgery-diagnosis-comments" id="surgery_diagnosis_comments" placeholder="Enter here" list="default_options1"></div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🩺 Surgery Block Report DCIS Percent</legend><input type="text" name="surgery-block-report-dcis-percent" id="surgery_block_report_dcis_percent" list="default_options"></div></div>

<div class="form-section">
    <h3>🩺 Surgery Block Report Perineural Invasion</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="surgery_block_report_perineural_invasion" name="surgery_block_report_perineural_invasion" value="seen">Seen</label>
        <label><input type="radio" id="surgery_block_report_perineural_invasion" name="surgery_block_report_perineural_invasion" value="not seen">Not Seen</label> 
        <label><input type="radio" id="surgery_block_report_perineural_invasion" name="surgery_block_report_perineural_invasion" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="surgery_block_report_perineural_invasion" name="surgery_block_report_perineural_invasion" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🩺 Surgery Block Report Necrosis</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="surgery_block_report_necrosis" name="surgery_block_report_necrosis" value="seen">Seen</label>
        <label><input type="radio" id="surgery_block_report_necrosis" name="surgery_block_report_necrosis" value="not seen">Not Seen</label> 
        <label><input type="radio" id="surgery_block_report_necrosis" name="surgery_block_report_necrosis" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="surgery_block_report_necrosis" name="surgery_block_report_necrosis" value="Not Applicable">Not Applicable </label></div><br>
        <legend>Comments</legend><input type="text" name="sx-block-report-lvi-percent-or-comments" id="sx_block_report_lvi_percent_or_comments" placeholder="Enter here">
</div>

<div class="form-section">
        <legend>🔎 Surgery Block Report Lymphovascular Invasion Comments</legend>
        <input type="text" name="surgery_block_report_lymphovascular_invasion_comments" id="surgery_block_report_lymphovascular_invasion_comments" placeholder="Enter here" list="comment_options">
        <datalist id="comment_options">
        <option value="Seen">
        <option value="Not Seen">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div class="form-section">
    <h3>🧫 Extra Nodal Extension</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="extra_nodal_extension" name="extra_nodal_extension" value="seen">Seen</label>
        <label><input type="radio" id="extra_nodal_extension" name="extra_nodal_extension" value="not seen">Not Seen</label> 
        <label><input type="radio" id="extra_nodal_extension" name="extra_nodal_extension" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="extra_nodal_extension" name="extra_nodal_extension" value="Not Applicable">Not Applicable </label></div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Stromal Tumor Infiltrating Lymphocytes</legend><input type="text" name="stromal_tumor_infiltrating_lymphocytes" id="stromal_tumor_infiltrating_lymphocytes" list="default_options"></div></div>

<div class="form-section">
    <h3>🧫 Tumor Desmoplastic Response</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_desmoplastic_response" name="tumor_desmoplastic_response" value="seen">Seen</label>
        <label><input type="radio" id="tumor_desmoplastic_response" name="tumor_desmoplastic_response" value="not seen">Not Seen</label> 
        <label><input type="radio" id="tumor_desmoplastic_response" name="tumor_desmoplastic_response" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="tumor_desmoplastic_response" name="tumor_desmoplastic_response" value="Not Applicable">Not Applicable </label></div>
</div>

<div class="form-section">
    <h3>🧫 Tumor Surgery Block ER</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_surgery_block_er" name="tumor_surgery_block_er" value="positive">Positive</label>
        <label><input type="radio" id="tumor_surgery_block_er" name="tumor_surgery_block_er" value="negative">Negative</label> 
        <label><input type="radio" id="tumor_surgery_block_er" name="tumor_surgery_block_er" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="tumor_surgery_block_er" name="tumor_surgery_block_er" value="Not Applicable">Not Applicable </label></div><BR></BR>
        <div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Tumor Surgery Block ER Percent </legend><input type="text" name="tumor-surgery-block-er-percent" id="tumor_surgery_block_er_percent" list="default_options"></div></div>
</div>


<div class="form-section">
    <h3>🧫 Tumor Surgery Block PR</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_surgery_block_pr" name="tumor_surgery_block_pr" value="positive">Positive</label>
        <label><input type="radio" id="tumor_surgery_block_pr" name="tumor_surgery_block_pr" value="negative">Negative</label> 
        <label><input type="radio" id="tumor_surgery_block_pr" name="tumor_surgery_block_pr" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="tumor_surgery_block_pr" name="tumor_surgery_block_pr" value="Not Applicable">Not Applicable </label></div><BR></BR>
        <div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Tumor Surgery Block PR Percent </legend><input type="text" name="tumor-surgery-block-pr-percent" id="tumor_surgery_block_pr_percent" list="default_options"></div></div>
</div>

<div class="form-section">
    <h3>🧫 Tumor Surgery Block HER2</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_surgery_block_her2" name="tumor_surgery_block_her2" value="positive">Positive</label>
        <label><input type="radio" id="tumor_surgery_block_her2" name="tumor_surgery_block_her2" value="negative">Negative</label> 
        <label><input type="radio" id="tumor_surgery_block_her2" name="tumor_surgery_block_her2" value="equivocal">Equivocal</label> 
        <label><input type="radio" id="tumor_surgery_block_her2" name="tumor_surgery_block_her2" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="tumor_surgery_block_her2" name="tumor_surgery_block_her2" value="Not Applicable">Not Applicable </label></div><BR></BR>
        <div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Tumor Surgery Block HER2 Grade</legend><input type="text" name="tumor-surgery-block-her2-grade" id="tumor_surgery_block_her2_grade" list="default_options"></div></div>
</div>

<div class="form-section">
    <h3>🧫 Tumor Surgery Block Fish</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_surgery_block_fish" name="tumor_surgery_block_fish" value="positive">Positive</label>
        <label><input type="radio" id="tumor_surgery_block_fish" name="tumor_surgery_block_fish" value="negative">Negative</label> 
        <label><input type="radio" id="tumor_surgery_block_fish" name="tumor_surgery_block_fish" value="Data Not Available">Data Not Available </label>
        <label><input type="radio" id="tumor_surgery_block_fish" name="tumor_surgery_block_fish" value="Not Applicable">Not Applicable </label></div><br>
        <div class="form-section">
    <div class="input-legend-pair">
        <legend>🔬 Tumor Surgery Block Ki67 Percent</legend><input type="text" name="tumor-surgery-block-ki67-percent" id="tumor_surgery_block_ki67_percent" list="default_options"></div></div>
</div>

<div class="form-section">
    <h3>🧬 Tumor Subtype Based On Surgery Tissue</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="ER/PR"> ER/PR</label>
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="ER/PR/HER2"> ER/PR/HER2</label>
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="HER2"> HER2</label>
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="TNBC"> TNBC</label>
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="Data Not Available"> Data Not Available</label>
        <label><input type="radio" id="tumor_subtype_based_on_surgery_tissue" name="tumor_subtype_based_on_surgery_tissue" value="Not Applicable"> Not Applicable</label>
    </div>
</div>

<!-- 3. palpable_node_excised_yes_no -->
<div class="form-section">
    <h3>👈 Palpable Node Excised</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="palpable_node_excised_yes_no" name="palpable_node_excised_yes_no" value="Yes"> Yes</label>
        <label><input type="radio" id="palpable_node_excised_yes_no" name="palpable_node_excised_yes_no" value="No"> No</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🧾 Palpable No Of Nodes Removed</legend>
    <input type="text" name="palpable_no_of_nodes_removed" id="palpable_no_of_nodes_removed" list="default_options">
    <datalist id="default_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>🧾 Palpable No Of Nodes Positive</legend>
    <input type="text" name="palpable_no_of_nodes_positive" id="palpable_no_of_nodes_positive" list="default_options">
    <datalist id="default_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div></div>

<div class="form-section">
    <h3>🧪 SLNB</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="slnb_yes_no" name="slnb_yes_no" value="Yes"> Yes</label>
        <label><input type="radio" id="slnb_yes_no" name="slnb_yes_no" value="No"> No</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📦 Sentinel Node Number Removed</legend>
    <input type="text" name="surgery_block_report_sentinel_node_number_removed" id="surgery_block_report_sentinel_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔬 Sentinel Node Number Positive</legend>
    <input type="text" name="surgery_block_report_sentinel_node_number_positive" id="surgery_block_report_sentinel_node_number_positive" list="default_options">
</div></div>

<div class="form-section">
    <h3>🩻 ALND </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="alnd_yes_no" name="alnd_yes_no" value="Yes"> Yes</label>
        <label><input type="radio" id="alnd_yes_no" name="alnd_yes_no" value="No"> No</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🫁 Axillary Node Number Removed</legend>
    <input type="text" name="surgery_block_report_axillary_node_number_removed" id="surgery_block_report_axillary_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🩸 Axillary Node Number Positive</legend>
    <input type="text" name="surgery_block_report_axillary_node_number_positive" id="surgery_block_report_axillary_node_number_positive" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🎯 Apical Node Number Removed</legend>
    <input type="text" name="surgery_block_report_apical_node_number_removed" id="surgery_block_report_apical_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🧠 Apical Node Number Positive</legend>
    <input type="text" name="surgery_block_report_apical_node_number_positive" id="surgery_block_report_apical_node_number_positive" list="default_options">
</div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📘 Name Of Any Other Node Excised</legend>
    <input type="text" name="name_of_any_other_node_excised" id="name_of_any_other_node_excised" list="other_node_options">
    <datalist id="other_node_options">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
       <legend>🔢 Other No Of Nodes Removed</legend>
    <input type="text" name="other_no_of_nodes_removed" id="other_no_of_nodes_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🧮 Other No Of Nodes Positive</legend>
    <input type="text" name="other_no_of_nodes_positive" id="other_no_of_nodes_positive" list="default_options">
</div></div>

<div class="form-section">
    <h3>🧬 Node Block Report Perinodal Spread</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="node_block_report_perinodal_spread_seen" name="node_block_report_perinodal_spread" value="Seen"> Seen</label>
        <label><input type="radio" id="node_block_report_perinodal_spread_not_seen" name="node_block_report_perinodal_spread" value="Not Seen"> Not Seen</label> 
        <label><input type="radio" id="node_block_report_perinodal_spread_dna" name="node_block_report_perinodal_spread" value="Data Not Available"> Data Not Available</label> 
        <label><input type="radio" id="node_block_report_perinodal_spread_na" name="node_block_report_perinodal_spread" value="Not Applicable"> Not Applicable</label> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Pathological Staging Pt</legend><input type="text" name="pathological_staging_pt" id="pathological_staging_pt" list="pathological_staging_pt_options">
    <datalist id="pathological_staging_pt_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Pathological Staging Pn </legend><input type="text" name="pathological_staging_pn" id="pathological_staging_pn" list="pathological_staging_pn_options">
    <datalist id="pathological_staging_pn_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Pathological Staging M</legend><input type="text" name="pathological_staging_m" id="pathological_staging_m" list="pathological_staging_m_options">
    <datalist id="pathological_staging_m_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🎯 Pathological Tumor Response</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="pathological_tumor_response_pcr" name="pathological_tumor_response" value="pCR"> pCR</label>
        <label><input type="radio" id="pathological_tumor_response_partial" name="pathological_tumor_response" value="Partial response"> Partial Response</label> 
        <label><input type="radio" id="pathological_tumor_response_partial" name="pathological_tumor_response" value="Not Applicable"> Not Applicable</label> 
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📊 RCB Class</legend><input type="text" name="rcb_class" id="rcb_class" list="rcb_class_options">
    <datalist id="rcb_class_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📈 RCB Index</legend><input type="text" name="rcb_index" id="rcb_index" list="rcb_index_options">
    <datalist id="rcb_index_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📌 Pathological Staging P Stage</legend><input type="text" name="pathological_staging_p_stage" id="pathological_staging_p_stage" list="pathological_staging_p_stage_options">
    <datalist id="pathological_staging_p_stage_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📚 Group Staging On Path</legend><input type="text" name="group_staging_on_path" id="group_staging_on_path" list="group_staging_on_path_options">
    <datalist id="group_staging_on_path_options">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🔬 Focality On Path</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="focality_on_path_unifocal" name="focality_on_path" value="Unifocal"> Unifocal</label>
        <label><input type="radio" id="focality_on_path_multifocal" name="focality_on_path" value="Multifocal"> Multifocal</label> 
        <label><input type="radio" id="focality_on_path_na" name="focality_on_path" value="Not Applicable"> Not Applicable</label> 
    </div>
</div>

<div class="form-section">
    <legend>📝 Additional Comments</legend>
    <input type="text" name="additional_comments" id="additional_comments" list="additional_comments_list">
    <datalist id="additional_comments_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📅 Date of Review Surgery Path</legend>
    <input type="date" name="date_of_review_surgery_path" id="date_of_review_surgery_path">
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>👨‍⚕️ Review Surgeon Name</legend>
    <input type="text" name="name_review_surgeon" id="name_review_surgeon" list="name_review_surgeon_list">
    <datalist id="name_review_surgeon_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🏥 Review Surgery Hospital UHID SID</legend>
    <input type="text" name="review_surgery_hospital_uhid_sid" id="review_surgery_hospital_uhid_sid" list="review_surgery_hospital_uhid_sid_list">
    <datalist id="review_surgery_hospital_uhid_sid_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>📍 Review Surgery Lesion Site</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_lesion_site" name="review_surgery_lesion_site" value="left">Left</label>
        <label><input type="radio" id="review_surgery_lesion_site" name="review_surgery_lesion_site" value="right">Right</label>
        <label><input type="radio" id="review_surgery_lesion_site" name="review_surgery_lesion_site" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_lesion_site" name="review_surgery_lesion_site" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div class="form-section">
    <h3>🩺 Review Sx Type Recon/BCS/TM</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_sx_type_recon_or_bcs_or_tm" name="review_sx_type_recon_or_bcs_or_tm" value="BCS">BCS</label>
        <label><input type="radio" id="review_sx_type_recon_or_bcs_or_tm" name="review_sx_type_recon_or_bcs_or_tm" value="Mastectomy">Mastectomy</label>
        <label><input type="radio" id="review_sx_type_recon_or_bcs_or_tm" name="review_sx_type_recon_or_bcs_or_tm" value="Mastectomy+ Recon">Mastectomy+ Recon</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>📐 Review Surgery Specimen Resection Size</legend>
    <input type="text" name="review_surgery_specimen_resection_size" id="review_surgery_specimen_resection_size" list="review_surgery_specimen_resection_size_list">
    <datalist id="review_surgery_specimen_resection_size_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>📏 Review Surgery Margin Size</legend>
    <input type="text" name="review_surgery_margin_size" id="review_surgery_margin_size" list="review_surgery_margin_size_list">
    <datalist id="review_surgery_margin_size_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>✂️ Review Surgery Revised Cut Margin Size</legend>
    <input type="text" name="review_surgery_revised_cut_margin_size" id="review_surgery_revised_cut_margin_size" list="review_surgery_revised_cut_margin_size_list">
    <datalist id="review_surgery_revised_cut_margin_size_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
</div>

<div class="form-section">
    <legend>🧾 Review Surgery Margin Report</legend>
    <input type="text" name="review_surgery_margin_report" id="review_surgery_margin_report" list="review_surgery_margin_report_list">
    <datalist id="review_surgery_margin_report_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🔢 Review Surgery Block Report Tumor Size</legend>
    <input type="text" name="review_surgery_block_report_tumor_size" id="review_surgery_block_report_tumor_size" list="review_surgery_block_report_tumor_size_list">
    <datalist id="review_surgery_block_report_tumor_size_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>📏 Review Surgery Tumor Size Unit</legend>
    <input type="text" name="review_surgery_tumor_size_unit" id="review_surgery_tumor_size_unit" list="review_surgery_tumor_size_unit_list">
    <datalist id="review_surgery_tumor_size_unit_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
        <legend>🧬 Review Surgery Block Report Grade</legend>
    <input type="text" name="review_surgery_block_report_grade" id="review_surgery_block_report_grade" list="review_surgery_block_report_grade_list">
    <datalist id="review_surgery_block_report_grade_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
<div class="form-section measurement-card">
       <legend>🧮 Review Surgery Nottingham Score</legend>
    <input type="text" name="review_surgery_nottingham_score" id="review_surgery_nottingham_score" list="review_surgery_nottingham_score_list">
    <datalist id="review_surgery_nottingham_score_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>
</div>

<div class="form-section">
    <legend>🩻 Review Surgery Path Diagnosis</legend>
    <input type="text" name="review_surgery_path_diagnosis" id="review_surgery_path_diagnosis" list="default_options">
</div>

<div class="form-section">
    <legend>📝 Review Surgery Path Diagnosis Comments</legend>
    <input type="text" name="review_surgery_path_diagnosis_comments" id="review_surgery_path_diagnosis_comments" list="default_options">
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧬 Review Surgery Block Report DCIS Percent</legend>
    <input type="text" name="review_surgery_block_report_dcis_percent" id="review_surgery_block_report_dcis_percent" list="review_surgery_block_report_dcis_percent_list">
    <datalist id="review_surgery_block_report_dcis_percent_list">
        <option value="No DCIS">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧠 Review Surgery Block Report Perineural Invasion </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_block_report_perineural_invasion" name="review_surgery_block_report_perineural_invasion" value="Seen">Seen</label>
        <label><input type="radio" id="review_surgery_block_report_perineural_invasion" name="review_surgery_block_report_perineural_invasion" value="Not Seen">Not Seen</label>
        <label><input type="radio" id="review_surgery_block_report_perineural_invasion" name="review_surgery_block_report_perineural_invasion" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_block_report_perineural_invasion" name="review_surgery_block_report_perineural_invasion" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div class="form-section">
    <h3>🧠 Review Surgery Block Report Necrosis</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_block_report_necrosis" name="review_surgery_block_report_necrosis" value="Seen">Seen</label>
        <label><input type="radio" id="review_surgery_block_report_necrosis" name="review_surgery_block_report_necrosis" value="Not Seen">Not Seen</label>
        <label><input type="radio" id="review_surgery_block_report_necrosis" name="review_surgery_block_report_necrosis" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_block_report_necrosis" name="review_surgery_block_report_necrosis" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div class="form-section">
    <legend>💧 Review SX Block Report LVI Percent Or Comments </legend>
    <input type="text" name="review_sx_block_report_lvi_percent_or_comments" id="review_sx_block_report_lvi_percent_or_comments" list="comment_options">
    <datalist id="comment_options">
        <option value="Seen">
        <option value="Not Seen">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
</div>

<div class="form-section">
    <legend>🧪 Review Surgery Stromal Tumor Infiltrating Lymphocytes </legend>
    <input type="text" name="review_surgery_stromal_tumor_infiltrating_lymphocytes" id="review_surgery_stromal_tumor_infiltrating_lymphocytes" list="default_options"></div>

<div class="form-section">
    <h3>🧱 Review Surgery Tumor Desmoplastic Response</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_tumor_desmoplastic_response" name="review_surgery_tumor_desmoplastic_response" value="Seen">Seen</label>
        <label><input type="radio" id="review_surgery_tumor_desmoplastic_response" name="review_surgery_tumor_desmoplastic_response" value="Not Seen">Not Seen</label>
        <label><input type="radio" id="review_surgery_tumor_desmoplastic_response" name="review_surgery_tumor_desmoplastic_response" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_tumor_desmoplastic_response" name="review_surgery_tumor_desmoplastic_response" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div class="form-section">
    <h3>🧫 Review Surgery Path ER </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_path_er" name="review_surgery_path_er" value="Positive">Positive</label>
        <label><input type="radio" id="review_surgery_path_er" name="review_surgery_path_er" value="Negative">Negative</label>
        <label><input type="radio" id="review_surgery_path_er" name="review_surgery_path_er" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_path_er" name="review_surgery_path_er" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>📊 Review Surgery Path ER Percent</legend>
    <input type="text" name="review_surgery_path_er_percent" id="review_surgery_path_er_percent" list="default_options">
    </div>
</div>

<div class="form-section">
    <h3>🧬 Review Surgery Path PR </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_path_pr" name="review_surgery_path_pr" value="Positive">Positive</label>
        <label><input type="radio" id="review_surgery_path_pr" name="review_surgery_path_pr" value="Negative">Negative</label>
        <label><input type="radio" id="review_surgery_path_pr" name="review_surgery_path_pr" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_path_pr" name="review_surgery_path_pr" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div id="Section" class="form-section">
    <div class="input-legend-pair">
    <legend>📈 Review Surgery Path PR Percent</legend>
    <input type="text" name="review_surgery_path_pr_percent" id="review_surgery_path_pr_percent" list="review_surgery_path_pr_percent_list">
    <datalist id="review_surgery_path_pr_percent_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist></div></div>
</div>

<div class="form-section">
    <h3>🧪 Review Surgery Path HER2</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_path_her2" name="review_surgery_path_her2" value="Positive">Positive</label>
        <label><input type="radio" id="review_surgery_path_her2" name="review_surgery_path_her2" value="Negative">Negative</label>
        <label><input type="radio" id="review_surgery_path_her2" name="review_surgery_path_her2" value="Equivocal">Equivocal</label>
        <label><input type="radio" id="review_surgery_path_her2" name="review_surgery_path_her2" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_path_her2" name="review_surgery_path_her2" value="Not Applicable">Not Applicable</label>
    </div><br>
    <div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧾 Review Surgery Path HER2 Grade </legend>
    <input type="text" name="review_surgery_path_her2_grade" id="review_surgery_path_her2_grade" list="review_surgery_path_her2_grade_list">
    <datalist id="review_surgery_path_her2_grade_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>
</div>

<div class="form-section">
    <h3>🧬 Review Surgery Path FISH</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_path_fish" name="review_surgery_path_fish" value="Positive">Positive</label>
        <label><input type="radio" id="review_surgery_path_fish" name="review_surgery_path_fish" value="Negative">Negative</label>
        <label><input type="radio" id="review_surgery_path_fish" name="review_surgery_path_fish" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_path_fish" name="review_surgery_path_fish" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧪 Review Surgery Ki67 </legend>
    <input type="text" name="review_surgery_ki67" id="review_surgery_ki67" list="review_surgery_ki67_list">
    <datalist id="review_surgery_ki67_list">
        <option value="Data Not Available">
        <option value="Not Applicable">
    </datalist>
    </div>
</div>

<div class="form-section">
    <h3>🧬 Review Surgery Tumor Subtype Based On Surgery Tissue</h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="ER/PR">ER/PR</label>
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="ER/PR/HER2">ER/PR/HER2</label>
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="HER2">HER2</label>
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="TNBC">TNBC</label>
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_tumor_subtype_based_on_surgery_tissue" name="review_surgery_tumor_subtype_based_on_surgery_tissue" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="measurementsCardGroup" class="card-group">
<div class="form-section measurement-card">
        <legend>🧮 Review Surgery Block Report Sentinel Node Number Removed </legend>
    <input type="text" name="review_surgery_block_report_sentinel_node_number_removed" id="review_surgery_block_report_sentinel_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔬 Review Surgery Block Report Sentinel Node Number Positive </legend>
    <input type="text" name="review_surgery_block_report_sentinel_node_number_positive" id="review_surgery_block_report_sentinel_node_number_positive" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🧮 Review Surgery Block Report Axillary Node Number Removed </legend>
    <input type="text" name="review_surgery_block_report_axillary_node_number_removed" id="review_surgery_block_report_axillary_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔬 Review Surgery Block Report Axillary Node Number Positive </legend>
    <input type="text" name="review_surgery_block_report_axillary_node_number_positive" id="review_surgery_block_report_axillary_node_number_positive" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🧮 Review Surgery Block Report Apical Node Number Removed </legend>
    <input type="text" name="review_surgery_block_report_apical_node_number_removed" id="review_surgery_block_report_apical_node_number_removed" list="default_options">
</div>
<div class="form-section measurement-card">
        <legend>🔬 Review Surgery Block Report Apical Node Number Positive </legend>
    <input type="text" name="review_surgery_block_report_apical_node_number_positive" id="review_surgery_block_report_apical_node_number_positive" list="default_options">
</div></div>

<div class="form-section">
    <h3>🧫 Review Surgery Node Block Report Perinodal Spread </h3>
    <div id="rearrangementOptionsContainer" class="radio-columns">
        <label><input type="radio" id="review_surgery_node_block_report_perinodal_spread" name="review_surgery_node_block_report_perinodal_spread" value="Seen">Seen</label>
        <label><input type="radio" id="review_surgery_node_block_report_perinodal_spread" name="review_surgery_node_block_report_perinodal_spread" value="Not Seen">Not Seen</label>
        <label><input type="radio" id="review_surgery_node_block_report_perinodal_spread" name="review_surgery_node_block_report_perinodal_spread" value="Data Not Available">Data Not Available</label>
        <label><input type="radio" id="review_surgery_node_block_report_perinodal_spread" name="review_surgery_node_block_report_perinodal_spread" value="Not Applicable">Not Applicable</label>
    </div>
</div>

<div id="Section" class="form-section">
    <div class="input-legend-pair">
        <legend>🧾 Review Surgery Pathological Staging PT </legend>
    <input type="text" name="review_surgery_pathological_staging_pt" id="review_surgery_pathological_staging_pt" list="default_options">
    </div>

<div class="input-legend-pair">
        <legend>🧾 Review Surgery Pathological Staging PN</legend>
    <input type="text" name="review_surgery_pathological_staging_pn" id="review_surgery_pathological_staging_pn" list="default_options">
    </div>
<div class="input-legend-pair">
        <legend>🧾 Review Surgery Pathological Staging M</legend>
    <input type="text" name="review_surgery_pathological_staging_m" id="review_surgery_pathological_staging_m" list="default_options">
    </div>

<div class="input-legend-pair">
        <legend>🧾 Review Surgery Pathological Staging P Stage</legend>
    <input type="text" name="review_surgery_pathological_staging_p_stage" id="review_surgery_pathological_staging_p_stage" list="default_options">
    </div>
</div>

<div class="form-section">
    <legend>🧠 Final Diagnosis</legend>
    <input type="text" name="final_diagnosis" id="final_diagnosis" list="default_options">
</div>

<!-- 💬 Case Summary SX Histopath Comments -->
<div class="form-section">
    <legend>💬 Case Summary SX Histopath Comments</legend>
    <input type="text" name="case_summ_sxhistopath_comments" id="case_summ_sxhistopath_comments" list="default_options">
</div>
</form>
    `,
    "Follow-up": `
    <form id="followupForm" onsubmit="followup(event)">
    <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
    <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">
    <div class="form-section">
  <legend>Surgery Date</legend>
  <input type="date" id="surgery_date" name="surgery_date" list="surgery_date_list">
</div>

<div class="form-section">
  <legend>Lesion Location</legend>
  <input type="text" id="lesion_location" name="lesion_location" list="lesion_location_list">
  <datalist id="lesion_location_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Location Of Lesion Category</legend>
  <input type="text" id="location_of_lesion_category" name="location_of_lesion_category" list="location_of_lesion_category_list">
  <datalist id="location_of_lesion_category_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Contact No</legend>
  <input type="text" id="contact_no" name="contact_no" list="contact_no_list">
  <datalist id="contact_no_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Email Id</legend>
  <input type="text" id="email_id" name="email_id" list="email_id_list">
  <datalist id="email_id_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Age</legend>
  <input type="text" id="age" name="age" list="age_list">
  <datalist id="age_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Gender</legend>
  <input type="text" id="gender" name="gender" list="gender_list">
  <datalist id="gender_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Hospital</legend>
  <input type="text" id="hospital" name="hospital" list="hospital_list">
  <datalist id="hospital_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Last Followup Date</legend>
  <input type="date" id="last_followup_date" name="last_followup_date" list="last_followup_date_list">
</div>

<div class="form-section">
  <legend>Last Followup Status</legend>
  <input type="text" id="last_followup_status" name="last_followup_status" list="last_followup_status_list">
  <datalist id="last_followup_status_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Last Followup Comments</legend>
  <input type="text" id="last_followup_comments" name="last_followup_comments" list="last_followup_comments_list">
  <datalist id="last_followup_comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Scheduled Appointment Date</legend>
  <input type="date" id="scheduled_appointment_date" name="scheduled_appointment_date" list="scheduled_appointment_date_list">
</div>

<div class="form-section">
  <legend>Date Of Visit</legend>
  <input type="date" id="date_of_visit" name="date_of_visit" list="date_of_visit_list">
</div>

<div class="form-section">
  <legend>Followup Duration In Months</legend>
  <input type="text" id="followup_duration_in_months" name="followup_duration_in_months" list="followup_duration_in_months_list">
  <datalist id="followup_duration_in_months_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Followup Duration In Years</legend>
  <input type="text" id="followup_duration_in_years" name="followup_duration_in_years" list="followup_duration_in_years_list">
  <datalist id="followup_duration_in_years_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Followup Visit Type</legend>
  <input type="text" id="followup_visit_type" name="followup_visit_type" list="followup_visit_type_list">
  <datalist id="followup_visit_type_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Followup Visit Duration</legend>
  <input type="text" id="followup_visit_duration" name="followup_visit_duration" list="followup_visit_duration_list">
  <datalist id="followup_visit_duration_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Followup Visit Other Duration</legend>
  <input type="text" id="followup_visit_other_duration" name="followup_visit_other_duration" list="followup_visit_other_duration_list">
  <datalist id="followup_visit_other_duration_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Diagnosis</legend>
  <input type="text" id="diagnosis" name="diagnosis" list="diagnosis_list">
  <datalist id="diagnosis_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Reason Complaint</legend>
  <input type="text" id="reason_complaint" name="reason_complaint" list="reason_complaint_list">
  <datalist id="reason_complaint_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Clinical Examination Findings</legend>
  <input type="text" id="clinical_examination_findings" name="clinical_examination_findings" list="clinical_examination_findings_list">
  <datalist id="clinical_examination_findings_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Cosmetic Score Lt Breast</legend>
  <input type="text" id="cosmetic_score_lt_breast" name="cosmetic_score_lt_breast" list="cosmetic_score_lt_breast_list">
  <datalist id="cosmetic_score_lt_breast_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Cosmetic Score Rt Breast</legend>
  <input type="text" id="cosmetic_score_rt_breast" name="cosmetic_score_rt_breast" list="cosmetic_score_rt_breast_list">
  <datalist id="cosmetic_score_rt_breast_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Followup Test Type Advised</legend>
  <input type="text" id="followup_test_type_advised" name="followup_test_type_advised" list="followup_test_type_advised_list">
  <datalist id="followup_test_type_advised_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Type Of Radiology Investigation Advised</legend>
  <input type="text" id="type_of_radiology_investigation_advised" name="type_of_radiology_investigation_advised" list="type_of_radiology_investigation_advised_list">
  <datalist id="type_of_radiology_investigation_advised_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Radiology Investigation Date</legend>
  <input type="date" id="radiology_investigation_date" name="radiology_investigation_date" list="radiology_investigation_date_list">
</div>

<div class="form-section">
  <legend>Radiology Investigation Impression</legend>
  <input type="text" id="radiology_investigation_impression" name="radiology_investigation_impression" list="radiology_investigation_impression_list">
  <datalist id="radiology_investigation_impression_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Type Of Other Investigation Advised</legend>
  <input type="text" id="type_of_other_investigation_advised" name="type_of_other_investigation_advised" list="type_of_other_investigation_advised_list">
  <datalist id="type_of_other_investigation_advised_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Other Investigation Date</legend>
  <input type="date" id="other_investigation_date" name="other_investigation_date" list="other_investigation_date_list">
</div>

<div class="form-section">
  <legend>Other Investigation Impression</legend>
  <input type="text" id="other_investigation_impression" name="other_investigation_impression" list="other_investigation_impression_list">
  <datalist id="other_investigation_impression_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>
<div class="form-section">
  <legend>Clinician's Advice:</legend>
  <input type="text" name="clinician_s_advice" id="clinician's_advice" list="clinician's_advice_list">
  <datalist id="clinician's_advice_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Recurrence Status:</legend>
  <input type="text" name="recurrence_status" id="recurrence_status" list="recurrence_status_list">
  <datalist id="recurrence_status_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Locoregional Recurrence Yes Or No:</legend>
  <input type="text" name="locoregional_recurrence_yes_or_no" id="locoregional_recurrence_yes_or_no" list="locoregional_recurrence_yes_or_no_list">
  <datalist id="locoregional_recurrence_yes_or_no_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Locoregional Recurrence Date:</legend>
  <input type="date" name="locoregional_recurrence_date" id="locoregional_recurrence_date" list="locoregional_recurrence_date_list">
</div>

<div class="form-section">
  <legend>Locoregional Recurrence Site:</legend>
  <input type="text" name="locoregional_recurrence_site" id="locoregional_recurrence_site" list="locoregional_recurrence_site_list">
  <datalist id="locoregional_recurrence_site_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Type Of Test For Recurrence:</legend>
  <input type="text" name="type_of_test_for_recurrence" id="type_of_test_for_recurrence" list="type_of_test_for_recurrence_list">
  <datalist id="type_of_test_for_recurrence_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Test Recurrence Report:</legend>
  <input type="text" name="test_recurrence_report" id="test_recurrence_report" list="test_recurrence_report_list">
  <datalist id="test_recurrence_report_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Test Recurrence Diagnosis:</legend>
  <input type="text" name="test_recurrence_diagnosis" id="test_recurrence_diagnosis" list="test_recurrence_diagnosis_list">
  <datalist id="test_recurrence_diagnosis_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Recurrence Treatment Details:</legend>
  <input type="text" name="recurrence_treatment_details" id="recurrence_treatment_details" list="recurrence_treatment_details_list">
  <datalist id="recurrence_treatment_details_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Distant Recurrence Yes Or No:</legend>
  <input type="text" name="distant_recurrence_yes_or_no" id="distant_recurrence_yes_or_no" list="distant_recurrence_yes_or_no_list">
  <datalist id="distant_recurrence_yes_or_no_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Date Of Distant Recurrence:</legend>
  <input type="date" name="date_of_distant_recurrence" id="date_of_distant_recurrence" list="date_of_distant_recurrence_list">
</div>

<div class="form-section">
  <legend>Site Distant Recurrence:</legend>
  <input type="text" name="site_distant_recurrence" id="site_distant_recurrence" list="site_distant_recurrence_list">
  <datalist id="site_distant_recurrence_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Benign Recurrence:</legend>
  <input type="text" name="benign_recurrence" id="benign_recurrence" list="benign_recurrence_list">
  <datalist id="benign_recurrence_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Benign Recurrence Date:</legend>
  <input type="date" name="benign_recurrence_date" id="benign_recurrence_date" list="benign_recurrence_date_list">
</div>

<div class="form-section">
  <legend>Follow Up Status:</legend>
  <input type="text" name="follow_up_status" id="follow_up_status" list="follow_up_status_list">
  <datalist id="follow_up_status_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Current Status Survivor Or Deceased:</legend>
  <input type="text" name="current_status_survivor_or_deceased" id="current_status_survivor_or_deceased" list="current_status_survivor_or_deceased_list">
  <datalist id="current_status_survivor_or_deceased_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Complications:</legend>
  <input type="text" name="complications" id="complications" list="complications_list">
  <datalist id="complications_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Type Of Post Surgery Complication:</legend>
  <input type="text" name="type_of_post_surgery_complication" id="type_of_post_surgery_complication" list="type_of_post_surgery_complication_list">
  <datalist id="type_of_post_surgery_complication_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Date Of Death:</legend>
  <input type="date" name="date_of_death" id="date_of_death" list="date_of_death_list">
</div>

<div class="form-section">
  <legend>Next Followup Visit Date:</legend>
  <input type="date" name="next_followup_visit_date" id="next_followup_visit_date" list="next_followup_visit_date_list">
</div>

<div class="form-section">
  <legend>Reminder Sms Whatsapp Jehangir It:</legend>
  <input type="text" name="reminder_sms_whatsapp_jehangir_it" id="reminder_sms_whatsapp_jehangir_it" list="reminder_sms_whatsapp_jehangir_it_list">
  <datalist id="reminder_sms_whatsapp_jehangir_it_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Reminder Phonecall:</legend>
  <input type="text" name="reminder_phonecall" id="reminder_phonecall" list="reminder_phonecall_list">
  <datalist id="reminder_phonecall_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Reminder Phonecall By:</legend>
  <input type="text" name="reminder_phonecall_by" id="reminder_phonecall_by" list="reminder_phonecall_by_list">
  <datalist id="reminder_phonecall_by_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Next Followup Visit Status:</legend>
  <input type="text" name="next_followup_visit_status" id="next_followup_visit_status" list="next_followup_visit_status_list">
  <datalist id="next_followup_visit_status_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Comments:</legend>
  <input type="text" name="comments" id="comments" list="comments_list">
  <datalist id="comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>

<div class="form-section">
  <legend>Case Summ Fup Comments:</legend>
  <input type="text" name="case_summ_fup_comments" id="case_summ_fup_comments" list="case_summ_fup_comments_list">
  <datalist id="case_summ_fup_comments_list">
    <option>Data Not Available</option>
    <option>Not Applicable</option>
  </datalist>
</div>
<!-- Submit Button -->
    <div class="submit-section">
      <button type="submit" class="submit-btn">Submit</button>
    </div>
</form></div>
    `,
    "Complications": " ",
    "Radiation": " ",
    "AST": " ",
    "Nutrition": " ",
    "Onco-psychology": " ",
    "PROMs":`
    <form id="test" onsubmit="combinePainInfo()">
    <input type="hidden" name="csrfmiddlewaretoken" value="{{ csrfToken }}">
    <input type="hidden" name="patient_id" value="{{ patient.patient_id }}">

      <!-- Pain Level Radio -->
      <p>Pain Level:</p>
      <label><input type="radio" name="pain_level" value="Mild" required> Mild</label>
      <label><input type="radio" name="pain_level" value="Moderate"> Moderate</label>
      <label><input type="radio" name="pain_level" value="Severe"> Severe</label>

      <!-- Pain Type Radio -->
      <p>Pain Type:</p>
      <label><input type="radio" name="pain_type" value="Sharp" required> Sharp</label>
      <label><input type="radio" name="pain_type" value="Dull"> Dull</label>

      <!-- Hidden field to store combined result -->
      <input type="hidden" name="pain_info" id="pain_info">

      <button type="submit">Submit</button>
</form>
    `,
  };

if (sectionName === "Visits") {
    patient_visits();
  }
if(sectionName === "Patient Information History"){
  loadPatientInfo();
}

if(sectionName === "Clinical Examination"){
  loadclinicalinfo();
}

if(sectionName === "Case Summary"){
  loadsummary();
}
if (sectionName === "Flight Plan") {
  loadFlightPlan();
}
if (sectionName === "Surgery_Bcs") {
  load_surgery();
}
if (sectionName === "Genetics") {
  load_genetics();
}
if (sectionName === "Radiology") {
    loadRadiology();
}
if (sectionName === "Follow-up") {
    loadFollowup();
}
if (sectionName === "NAST") {
    loadnastinfo();
}


  const summaryDiv = document.getElementById("caseSummary");
  summaryDiv.innerHTML = `
      <h3>${sectionName}:</h3>
      <p>${
        contentMap[sectionName] ||
        "Details are not available for this section yet."
      }</p>
    `;
}

const csrfToken = "{{ csrf_token }}";
// Optional: add JS functions for button actions
function scrollToVisitForm() {
  const form = document.getElementById("visitForm");
  if (form) form.scrollIntoView({ behavior: "smooth" });
}

function uploadImages() {
  alert("Upload Images functionality not implemented yet.");
}

function patient_visits() {
  const patient_id = document.getElementById("p_id").innerText;
  fetch(`/visit_details/${patient_id}`)
    .then((response) => response.json())
    .then((details) => {
      const tableBody = document.getElementById("visitTableBody");
      tableBody.innerHTML = ""; 

      details.forEach((visit) => {
        const row = document.createElement("tr");
        row.innerHTML = `
                <td>${visit.visit_date}</td>
                <td>${visit.visit_type}</td>
                <td>${visit.TypeofInvestigation}</td>
                <td>${visit.DateofInvestigation}</td>
                <td>${visit.Notes}</td>
                <td>${visit.NextVisitDate}</td>
            `;
        tableBody.appendChild(row);
      });
    })
    .catch((error) => {
      console.error("Error fetching visit details:", error);
    });
}

function add_details(event){
  const patient_id = document.getElementById("p_id").innerText;
  event.preventDefault(); 
  fetch(`/add_visit/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      patientId: patient_id,
      visitDate: document.getElementById('visitDate').value,
      investigation: document.getElementById('investigation').value,
      visitType: document.getElementById('visitType').value,
      notes: document.getElementById('notes').value,
      nextVisitDate: document.getElementById('nextVisit').value
    })
  })
  .then(response => {
    if (response.ok) {
      alert("Visit details added successfully!");
      patient_visits();
      document.getElementById("visitForm").reset();
    } else {
      alert("Failed to add visit details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function getCSRFToken() {
  const token = document.querySelector('[name=csrfmiddlewaretoken]');
  return token ? token.value : '';
}

document.addEventListener("DOMContentLoaded", function () {
  const patient_id_elem = document.getElementById("p_id");
  if (patient_id_elem) {
    const patient_id = patient_id_elem.innerText;
    // You can now call patient_visits() if needed
  } else {
    console.error("Patient ID element not found.");
  }
});


 let editing = false;

  function toggleEdit() {
    const fields = [
      document.getElementById('diagnosis'),
      document.getElementById('complaint'),
      document.getElementById('clinical_staging'),
      document.getElementById('diagnostic_workup'),
      document.getElementById('radiology_workup')
    ];
    const saveBtn = document.getElementById('save-btn');
    const editBtn = document.getElementById('edit-btn');

    if (!editing) {
      let anyFieldEnabled = false;
      fields.forEach(field => {
        if (!field.value.trim()) {
          field.removeAttribute('disabled');
          anyFieldEnabled = true;
        }
      });

      if (anyFieldEnabled) {
        saveBtn.style.display = 'inline-block';
      }

      editBtn.innerText = "Cancel Edit";
    } else {
      fields.forEach(field => field.setAttribute('disabled', 'disabled'));
      saveBtn.style.display = 'none';
      editBtn.innerText = "Edit Empty Fields";
    }

    editing = !editing;
  }


function convertToNumberOrNull(value) {
  return value === "" ? null : Number(value);
}

function convertToDateOrNull(value) {
  return value === "" ? null : value;
}

function getRadioValueOrNull(name) {
  const selected = document.querySelector(`input[name="${name}"]:checked`);
  return selected ? selected.value : null;
}

function getCheckedValuesOrNull(name) {
  const values = Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(cb => cb.value);
  return values.length > 0 ? values : null;
}

function convertToDecimalOrNull(value) {
  return value === "" ? null : parseFloat(value);
}

function convertToTextOrNull(value) {
  return value === "" ? null : value;
}



function loadPatientInfo() {
   const patient_id = document.getElementById("p_id").innerText;
  fetch(`/patient/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient not found");
      }
      return response.json();
    })
    .then(data => {
      const setRadioValue = (name, value) => {
        const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
        if (radio) radio.checked = true;
      };
      const setCheckboxGroup = (name, values) => {
      const checkboxes = document.querySelectorAll(`input[name="${name}"]`);
      checkboxes.forEach(cb => {
      cb.checked = values.includes(cb.value);
      });
      };

    document.getElementById("patient_id").value=data.patient_id
    document.getElementById("jehangir_id").value=data.jehangir_id
    document.getElementById("file_number").value=data.file_number
    document.getElementById("referred_by").value=data.referred_by
    document.getElementById("date").value=data.date_of_registration
    document.getElementById("name").value=data.name
    document.getElementById("age").value=data.age
    document.getElementById("dob").value=data.dob
    document.getElementById("gender").value=data.gender
    document.getElementById("identity_card").value=data.identity_card
    document.getElementById("id_number").value=data.id_number
    document.getElementById("curr_address").value=data.address
    document.getElementById("perm_address").value=data.address
    document.getElementById("phone").value=data.phone
    document.getElementById("alternate_number").value=data.alternate_number
    document.getElementById("occupation").value=data.occupation
    document.getElementById("email").value=data.email
    document.getElementById("height").value=data.height
    document.getElementById("weight").value=data.weight
    document.getElementById("bmi").value=data.bmi
    setRadioValue("income",data.income)
    setRadioValue("supplement",data.supplement)
    document.getElementById("supplementType").value=data.supplementType
    document.getElementById("quantity").value=data.quantity
    document.getElementById("usage").value=data.usage
    setRadioValue("physical_activity_y_n",data.physical_activity_y_n)
    document.getElementById("type_physical_activity").value=data.type_physical_activity
    document.getElementById("frequency_physical_activity").value=data.frequency_physical_activity
    setCheckboxGroup("diet",data.diet)
    setRadioValue("alcohol_y_n",data.alcohol_y_n)
    document.getElementById("alcohol_age").value=data.alcohol_consumption_age_yrs
    document.getElementById("alcohol_quantity").value=data.quantity_alcohol_per_week
    document.getElementById("alcohol_duration").value=data.duration_alcohol_consumption
    document.getElementById("alcohol_comments").value=data.comments_alcohol
    setRadioValue("tobacco_y_n",data.tobacco_y_n)
    setCheckboxGroup("tobacco_exposure_modes",data.tobacco_exposure_modes)
    setCheckboxGroup("tobacco_types",data.tobacco_types)
    document.getElementById("tobacco_age").value=data.tobacco_consumption_age_yrs
    document.getElementById("tobacco_frequency").value=data.tobacco_frequency
    document.getElementById("tobacco_quantity").value=data.quantity_tobacco_per_week
    document.getElementById("tobacco_duration").value=data.duration_tobacco_consumption
    document.getElementById("tobacco_comments").value=data.comments_tobacco
    document.getElementById("other_habits").value=data.other_deleterious_habits
    document.getElementById("marital_status").value=data.marital_status
    setRadioValue("children",data.children)
    document.getElementById("daughters").value=data.daughters
    document.getElementById("sons").value=data.sons
    document.getElementById("age_at_menarche").value=data.age_at_menarche
    document.getElementById("period_type").value=data.period_type
    document.getElementById("last_menstrual_period").value=data.last_menstrual_period
    document.getElementById("menopause_status").value=data.menopause_status
    document.getElementById("age_at_menopause").value=data.age_at_menopause
    document.getElementById("conceptions").value=data.conceptions
    document.getElementById("pregnancy").value=data.pregnancies
    document.getElementById("abortions").value=data.abortions
    document.getElementById("duration").value=data.duration
    document.getElementById("treatment_first").value=data.treatment_first
    document.getElementById("year_first").value=data.year_first
    document.getElementById("medical_first").value=data.medical_first
    document.getElementById("treatment_second").value=data.treatment_second
    document.getElementById("year_second").value=data.year_second
    document.getElementById("medical_second").value=data.medical_second
    document.getElementById("treatment_second").value=data.treatment_second
    document.getElementById("year_second").value=data.year_second
    document.getElementById("medical_second").value=data.medical_second
    document.getElementById("treatment_third").value=data.treatment_third
    document.getElementById("year_third").value=data.year_third
    document.getElementById("medical_third").value=data.medical_third
    document.getElementById("treatment_fourth").value=data.treatment_fourth
    document.getElementById("year_fourth").value=data.year_fourth
    document.getElementById("medical_fourth").value=data.medical_fourth
    document.getElementById("data_detection").value=data.data_detection
    setCheckboxGroup("complaints_detected",data.complaints_detected)
    document.getElementById("age_diagnosis").value=data.age_diagnosis
    setRadioValue("metastasis",data.metastasis)
    setRadioValue("bone_pain",data.bone_pain)
    setRadioValue("cough",data.cough)
    setRadioValue("jaundice",data.jaundice)
    setRadioValue("headache",data.headache)
    setRadioValue("weight_loss",data.weight_loss)
    document.getElementById("type_previous_cancer").value=data.type_previous_cancer
    document.getElementById("year_diagnosed_previous_cancer").value=data.year_diagnosed_previous_cancer
    setRadioValue("siblings",data.siblings)
    document.getElementById("sisters").value=data.sisters
    document.getElementById("brothers").value=data.brothers
    document.getElementById("age_first").value=data.age_first
    document.getElementById("cancer_first").value=data.cancer_first
    document.getElementById("degree_first").value=data.degree_first
    document.getElementById("relation_first").value=data.relation_first
    document.getElementById("age_second").value=data.age_second
    document.getElementById("cancer_second").value=data.cancer_second
    document.getElementById("degree_second").value=data.degree_second
    document.getElementById("relation_second").value=data.relation_second
    document.getElementById("usg_abdomen").value=data.usg_abdomen
    document.getElementById("diag_usg").value=data.diag_usg
    document.getElementById("detail_diag_usg").value=data.detail_diag_usg
    document.getElementById("cect").value=data.cect
    document.getElementById("visceral_cect").value=data.visceral_cect
    document.getElementById("cect_thorax").value=data.cect_thorax
    document.getElementById("pet").value=data.pet
    document.getElementById("visceral_pet").value=data.visceral_pet
    document.getElementById("detail_pet_scan").value=data.detail_pet_scan
    document.getElementById("skeletal_pet").value=data.skeletal_pet
    document.getElementById("detail_skeletal_scan").value=data.detail_skeletal_scan
    document.getElementById("bone_scan").value=data.bone_scan
    document.getElementById("skelatal_metasis_bone").value=data.skelatal_metasis_bone
    document.getElementById("Detail_Skeletal_Metastasis_Bone").value=data.Detail_Skeletal_Metastasis_Bone
    document.getElementById("pih_notes").value=data.pih_notes
    setRadioValue("treatment",data.treatment)
    setRadioValue("treatment2",data.treatment2)
    setRadioValue("treatment3",data.treatment3)
    setRadioValue("treatment4",data.treatment4)
    document.getElementById("duration_1").value=data.duration_1
    document.getElementById("details_1").value=data.details_1
    document.getElementById("duration_2").value=data.duration_2
    document.getElementById("details_2").value=data.details_2
    document.getElementById("duration_3").value=data.duration_3
    document.getElementById("details_3").value=data.details_3
    document.getElementById("duration_4").value=data.duration_4
    document.getElementById("details_4").value=data.details_4
    setRadioValue("clinical_sign1",data.clinical_sign1)
    setRadioValue("clinical_sign2",data.clinical_sign2)
    setRadioValue("clinical_sign3",data.clinical_sign3)
    setRadioValue("clinical_sign4",data.clinical_sign4)
    document.getElementById("lump_right").value=data.lump_right
    document.getElementById("lump_left").value=data.lump_left
    document.getElementById("pain_right").value=data.pain_right
    document.getElementById("pain_left").value=data.pain_left
    document.getElementById("discharge_left").value=data.discharge_left
    document.getElementById("discharge_right").value=data.discharge_right
    document.getElementById("retraction_right").value=data.retraction_right
    document.getElementById("retraction_left").value=data.retraction_left
    })
    .catch(error => {
      console.error("Error loading patient data:", error);
    });
}

function pih(event) {
  const patient_id = document.getElementById("p_id").innerText;
  event.preventDefault();
  const income = document.querySelector('input[name="income"]:checked')?.value || "";
  const supplement = document.querySelector('input[name="supplement"]:checked')?.value || "";
  const supplementType = document.getElementById("supplementType")?.value || "";
  const diet = Array.from(document.querySelectorAll('input[name="diet"]:checked')).map(cb => cb.value);
  const tobacco_exposure_modes = Array.from(document.querySelectorAll('input[name="tobacco_exposure_modes"]:checked')).map(cb => cb.value);
  const tobacco_types = Array.from(document.querySelectorAll('input[name="tobacco_types"]:checked')).map(cb => cb.value);
  const complaints_detected = document.querySelector('input[name="complaints_detected"]:checked')?.value || "";

  fetch(`/patient/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      height: convertToDecimalOrNull(document.getElementById('height')?.value),
      weight: convertToDecimalOrNull(document.getElementById('weight')?.value),
      bmi: convertToDecimalOrNull(document.getElementById('bmi')?.value),
      income,
      supplement,
      supplementType,
      quantity: convertToTextOrNull(document.getElementById('quantity')?.value),
      usage: convertToTextOrNull(document.getElementById('usage')?.value),
      physical_activity_y_n: getRadioValueOrNull("physical_activity_y_n"),
      type_physical_activity: convertToTextOrNull(document.getElementById('type_physical_activity')?.value),
      frequency_physical_activity: convertToTextOrNull(document.getElementById('frequency_physical_activity')?.value),
      diet,
      alcohol_y_n: getRadioValueOrNull("alcohol_y_n"),
      alcohol_consumption_age_yrs: convertToTextOrNull(document.getElementById('alcohol_age')?.value),
      quantity_alcohol_per_week: convertToTextOrNull(document.getElementById('alcohol_quantity')?.value),
      duration_alcohol_consumption: convertToTextOrNull(document.getElementById('alcohol_duration')?.value),
      comments_alcohol: convertToTextOrNull(document.getElementById('alcohol_comments')?.value),
      tobacco_y_n: getRadioValueOrNull("tobacco_y_n"),
      tobacco_exposure_modes,
      tobacco_types,
      tobacco_consumption_age_yrs: convertToTextOrNull(document.getElementById('tobacco_age')?.value),
      tobacco_frequency: convertToTextOrNull(document.getElementById('tobacco_frequency')?.value),
      quantity_tobacco_per_week: convertToTextOrNull(document.getElementById('tobacco_quantity')?.value),
      duration_tobacco_consumption: convertToTextOrNull(document.getElementById('tobacco_duration')?.value),
      comments_tobacco: convertToTextOrNull(document.getElementById('tobacco_comments')?.value),
      other_deleterious_habits: convertToTextOrNull(document.getElementById('other_habits')?.value),
      marital_status: convertToTextOrNull(document.getElementById('marital_status')?.value),
      children: convertToNumberOrNull(getRadioValueOrNull("children")),
      daughters: convertToNumberOrNull(document.getElementById('daughters')?.value),
      sons: convertToNumberOrNull(document.getElementById('sons')?.value),
      age_at_menarche: convertToNumberOrNull(document.getElementById('age_at_menarche')?.value),
      period_type: convertToTextOrNull(document.getElementById('period_type')?.value),
      last_menstrual_period: convertToDateOrNull(document.getElementById('last_menstrual_period')?.value),
      menopause_status: convertToTextOrNull(document.getElementById('menopause_status')?.value),
      age_at_menopause: convertToNumberOrNull(document.getElementById('age_at_menopause')?.value),
      menopause_complications: convertToTextOrNull(document.getElementById('menopause_complications')?.value),
      conceptions: convertToNumberOrNull(document.getElementById('conceptions')?.value),
      pregnancy: convertToNumberOrNull(document.getElementById('pregnancy')?.value),
      abortions: convertToNumberOrNull(document.getElementById('abortions')?.value),
      medical_first: convertToTextOrNull(document.getElementById('medical_first')?.value),
      year_first: convertToTextOrNull(document.getElementById('year_first')?.value),
      treatment_first: convertToTextOrNull(document.getElementById('treatment_first')?.value),
      medical_second: convertToTextOrNull(document.getElementById('medical_second')?.value),
      year_second: convertToTextOrNull(document.getElementById('year_second')?.value),
      treatment_second: convertToTextOrNull(document.getElementById('treatment_second')?.value),
      medical_third: convertToTextOrNull(document.getElementById('medical_third')?.value),
      year_third: convertToTextOrNull(document.getElementById('year_third')?.value),
      treatment_third: convertToTextOrNull(document.getElementById('treatment_third')?.value),
      medical_fourth: convertToTextOrNull(document.getElementById('medical_fourth')?.value),
      year_fourth: convertToTextOrNull(document.getElementById('year_fourth')?.value),
      treatment_fourth: convertToTextOrNull(document.getElementById('treatment_fourth')?.value),
      complaints_detected,
      data_detection: convertToDateOrNull(document.getElementById('data_detection')?.value),
      age_diagnosis: convertToTextOrNull(document.getElementById('age_diagnosis')?.value),
      duration: convertToTextOrNull(document.getElementById('duration')?.value),
      metastasis: getRadioValueOrNull("metastasis"),
      bone_pain: getRadioValueOrNull("bone_pain"),
      cough: getRadioValueOrNull("cough"),
      jaundice: getRadioValueOrNull("jaundice"),
      headache: getRadioValueOrNull("headache"),
      weight_loss: getRadioValueOrNull("weight_loss"),
      type_previous_cancer: convertToTextOrNull(document.getElementById('type_previous_cancer')?.value),
      year_diagnosed_previous_cancer: convertToTextOrNull(document.getElementById('year_diagnosed_previous_cancer')?.value),
      siblings: getRadioValueOrNull("siblings"),
      sisters: convertToNumberOrNull(document.getElementById('sisters')?.value),
      brothers: convertToNumberOrNull(document.getElementById('brothers')?.value),
      cancer_first: convertToTextOrNull(document.getElementById('cancer_first')?.value),
      relation_first: convertToTextOrNull(document.getElementById('relation_first')?.value),
      degree_first: convertToTextOrNull(document.getElementById('degree_first')?.value),
      age_first: convertToNumberOrNull(document.getElementById('age_first')?.value),
      cancer_second: convertToTextOrNull(document.getElementById('cancer_second')?.value),
      relation_second: convertToTextOrNull(document.getElementById('relation_second')?.value),
      degree_second: convertToTextOrNull(document.getElementById('degree_second')?.value),
      age_second: convertToTextOrNull(document.getElementById('age_second')?.value),
      usg_abdomen: convertToTextOrNull(document.getElementById('usg_abdomen')?.value),
      diag_usg: convertToTextOrNull(document.getElementById('diag_usg')?.value),
      detail_diag_usg: convertToTextOrNull(document.getElementById('detail_diag_usg')?.value),
      cect: convertToTextOrNull(document.getElementById('cect')?.value),
      visceral_cect: convertToTextOrNull(document.getElementById('visceral_cect')?.value),
      cect_thorax: convertToTextOrNull(document.getElementById('cect_thorax')?.value),
      pet: convertToTextOrNull(document.getElementById('pet')?.value),
      visceral_pet: convertToTextOrNull(document.getElementById('visceral_pet')?.value),
      detail_pet_scan: convertToTextOrNull(document.getElementById('detail_pet_scan')?.value),
      skeletal_pet: convertToTextOrNull(document.getElementById('skeletal_pet')?.value),
      detail_skeletal_scan: convertToTextOrNull(document.getElementById('detail_skeletal_scan')?.value),
      bone_scan: convertToTextOrNull(document.getElementById('bone_scan')?.value),
      skelatal_metasis_bone: convertToTextOrNull(document.getElementById('skelatal_metasis_bone')?.value),
      Detail_Skeletal_Metastasis_Bone: convertToTextOrNull(document.getElementById('Detail_Skeletal_Metastasis_Bone')?.value),
      pih_notes: convertToTextOrNull(document.getElementById('pih_notes')?.value),
      treatment:getRadioValueOrNull('treatment'),
      treatment2:getRadioValueOrNull('treatment2'),
      treatment3:getRadioValueOrNull('treatment3'),
      treatment4:getRadioValueOrNull('treatment4'),
      details_1:convertToTextOrNull(document.getElementById('details_1')?.value),
      duration_1:convertToTextOrNull(document.getElementById("duration_1")?.value),
      details_2:convertToTextOrNull(document.getElementById('details_2')?.value),
      duration_2:convertToTextOrNull(document.getElementById("duration_2")?.value),
      details_3:convertToTextOrNull(document.getElementById('details_3')?.value),
      duration_3:convertToTextOrNull(document.getElementById("duration_3")?.value),
      details_4:convertToTextOrNull(document.getElementById('details_4')?.value),
      duration_4:convertToTextOrNull(document.getElementById("duration_4")?.value),
      clinical_sign1:getRadioValueOrNull('clinical_sign1'),
      clinical_sign2:getRadioValueOrNull('clinical_sign2'),
      clinical_sign3:getRadioValueOrNull('clinical_sign3'),
      clinical_sign4:getRadioValueOrNull('clinical_sign4'),
      pain_right:convertToTextOrNull(document.getElementById("pain_right")?.value),
      lump_right:convertToTextOrNull(document.getElementById("lump_right")?.value),
      discharge_right:convertToTextOrNull(document.getElementById("discharge_right")?.value),
      retraction_right:convertToTextOrNull(document.getElementById("retraction_right")?.value),
      pain_left:convertToTextOrNull(document.getElementById("pain_left")?.value),
      lump_left:convertToTextOrNull(document.getElementById("lump_left")?.value),
      discharge_left:convertToTextOrNull(document.getElementById("discharge_left")?.value),
      retraction_left:convertToTextOrNull(document.getElementById("retraction_left")?.value),
      })
  })

  .then(response => {
    if (response.ok) {
      alert("Patient details added successfully!");
      loadPatientInfo();
    } else {
      alert("Failed to add details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}


function clinical_exam(event) {
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;
  const arm_edema = document.querySelector('input[name="arm_edema"]:checked')?.value || "";
  const breast_size = document.querySelector('input[name="breast_size"]:checked')?.value || "";
  const ptosis = document.querySelector('input[name="ptosis"]:checked')?.value || "";
  const lump_in_breast = document.querySelector('input[name="lump"]:checked')?.value || "";
  const mastitis_type = document.querySelector('input[name="mastitis"]:checked')?.value || "";
  const tenderness = document.querySelector('input[name="tenderness"]:checked')?.value || "";
  const nipple_retraction = document.querySelector('input[name="nipple_retraction"]:checked')?.value || "";
  const discharge = document.querySelector('input[name="discharge"]:checked')?.value || "";
  const discharge_type = document.querySelector('input[name="discharge_type"]:checked')?.value || "";
  const skin_change = document.querySelector('input[name="skin_change"]:checked')?.value || "";
  const lump_size = document.querySelector('input[name="size"]:checked')?.value || "";
  const lump_consistency = document.querySelector('input[name="consistency"]:checked')?.value || "";
  const axillary_location = document.querySelector('input[name="axillary_location"]:checked')?.value || "";
  const axillary_fixity = document.querySelector('input[name="axillary_fixity"]:checked')?.value || "";
  const supraclavicular_location = document.querySelector('input[name="supraclav_location"]:checked')?.value || "";
  const supraclavicular_fixity = document.querySelector('input[name="supraclav_fixity"]:checked')?.value || "";
  const contralateral_breast = document.querySelector('input[name="contralateral"]:checked')?.value || "";
  const consent = document.querySelector('input[name="consent"]:checked')?.value || "";

  fetch(`/clinical_exam/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      arm_edema,
      breast_size,
      ptosis,
      bra_size_number: convertToNumberOrNull(document.getElementById("bra_size_number").value),
      bra_size_cup: document.getElementById("bra_size_cup").value,
      lump_in_breast: lump_in_breast,
      mastitis: mastitis_type,
      tenderness:tenderness,
      nipple_retraction: nipple_retraction,
      discharge,
      discharge_type,
      skin_change,
      skin_change_type: Array.from(document.querySelectorAll('input[name="skin_change_type[]"]:checked')).map(cb => cb.value),
      location_right: Array.from(document.querySelectorAll('input[name="location_right[]"]:checked')).map(cb => cb.value),
      location_left: Array.from(document.querySelectorAll('input[name="location_left[]"]:checked')).map(cb => cb.value),
      location_of_lesion_category: document.getElementById("lesion_location_category").value,
      lump_size,
      lump_consistency,
      sternal_notch_to_nipple_distance_cm: document.getElementById("sternal_to_nipple").value,
      tumor_distance_from_nipple: document.getElementById("tumor_distance").value,
      distance_from_im_crease_lower_quadrant_tumor: document.getElementById("im_crease_distance").value,
      skin_tethering: document.getElementById("skin_tethering").value,
      local_edema: document.getElementById("local_edema").value,
      tumor_breast_ratio: convertToNumberOrNull(document.getElementById("tumor_breast_ratio").value),
      axillary_location,
      axillary_fixity,
      axillary_size: convertToNumberOrNull(document.getElementById("auxillary_node_size").value),
      axillary_number: convertToNumberOrNull(document.getElementById("auxillary_node_number").value),
      supraclavicular_size: convertToNumberOrNull(document.getElementById("supraclavicular_nodes_size").value),
      supraclavicular_number: convertToNumberOrNull(document.getElementById("supraclavicular_nodes_number").value),
      supraclavicular_location,
      supraclavicular_fixity,
      arm_circumfernce_cm:convertToNumberOrNull(document.getElementById("arm_circumferance").value),
      arm_volume_cc:convertToNumberOrNull(document.getElementById("arm_volume").value),
      arm_to_elbow_cm:convertToNumberOrNull(document.getElementById("arm_elbow").value),
      contralateral_breast,
      consent,
      diagnosis_and_advice_notes: document.getElementById("diag_notes").value,
      status_of_the_disease: document.getElementById("status_disease").value,
      ecog: convertToNumberOrNull(document.getElementById("clinical_ecog").value),
      on_examination_notes: document.getElementById("clinical_notes").value,
      provisional_diagnosis: document.getElementById("Provisional_Diagnosis").value,
      follow_up_advised: document.getElementById("clinical_followup").value,
      comments:document.getElementById("comments").value,
    }) 
  })
  .then(response => {
    if (response.ok) {
      alert("Patient details added successfully!");
    } else {
      alert("Failed to add details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function loadclinicalinfo(){
  const patient_id = document.getElementById("p_id").innerText;
  fetch(`/clinical_exam/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient not found");
      }
      return response.json();
    })
    .then(data => {
      const setRadioValue = (name, value) => {
        const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
        if (radio) radio.checked = true;
      };
      const setCheckboxGroup = (name, values) => {
      const checkboxes = document.querySelectorAll(`input[name="${name}"]`);
      checkboxes.forEach(cb => {
      cb.checked = values.includes(cb.value);
      });
      };

      setRadioValue("arm_edema", data.arm_edema);
      setRadioValue("breast_size", data.breast_size);
      setRadioValue("ptosis",data.ptosis);
      setRadioValue("lump", data.lump_in_breast);
      setRadioValue("mastitis", data.mastitis_type);
      setRadioValue("tenderness", data.tenderness);
      setRadioValue("nipple_retraction", data.nipple_retraction);
      setRadioValue("discharge", data.discharge);
      setRadioValue("discharge_type", data.discharge_type);
      setRadioValue("skin_change", data.skin_change);
      setCheckboxGroup("skin_change_type[]", data.skin_change_type);
      setCheckboxGroup("location_right[]", data.location_right);
      setCheckboxGroup("location_left[]", data.location_left);
      setRadioValue("size", data.size);
      setRadioValue("consistency", data.consistency);
      setRadioValue("axillary_location", data.axillary_location);
      setRadioValue("axillary_fixity",data.axillary_fixity);
      setRadioValue("supraclav_location",data.supraclav_location);
      setRadioValue("supraclav_fixity",data.supraclav_fixity);
      setRadioValue("consent",data.consent);
      setRadioValue("contralateral",data.contralateral);
      document.getElementById("bra_size_number").value=data.bra_size
      document.getElementById("bra_size_cup").value=data.bra_cup_size
      document.getElementById("lesion_location_category").value=data.location_of_lesion
      document.getElementById("sternal_to_nipple").value=data.sternal_notch_to_nipple
      document.getElementById("tumor_distance").value=data.tumor_distance_from_nipple
      document.getElementById("im_crease_distance").value=data.distance_from_im_crease
      document.getElementById("skin_tethering").value=data.skin_tethering
      document.getElementById("local_edema").value=data.local_edema
      document.getElementById("tumor_breast_ratio").value=data.tumor_breast_ratio
      document.getElementById("supraclavicular_nodes_number").value=data.supraclavicular_nodes_number
      document.getElementById("supraclavicular_nodes_size").value=data.supraclavicular_nodes_size
      document.getElementById("auxillary_node_number").value=data.auxillary_node_number
      document.getElementById("auxillary_node_size").value=data.auxillary_node_size
      document.getElementById("arm_circumferance").value=data.arm_circumferance
      document.getElementById("arm_volume").value=data.arm_volume
      document.getElementById("arm_elbow").value=data.arm_elbow
      document.getElementById("diag_notes").value=data.diag_notes
      document.getElementById("status_disease").value=data.status_disease
      document.getElementById("clinical_ecog").value=data.clinical_ecog
      document.getElementById("clinical_notes").value=data.clinical_notes
      document.getElementById("Provisional_Diagnosis").value=data.Provisional_Diagnosis
      document.getElementById("clinical_followup").value=data.clinical_followup
      document.getElementById("comments").value=data.comments
    })
    .catch(error => {
      console.error("Error loading patient data:", error);
    });
}

function case_summary(event){
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;
  const lesion_location = Array.from(document.querySelectorAll('input[name="lesion_location"]:checked')).map(cb => cb.value);
  const past_outside_diagnostic_workup_y_n = document.querySelector('input[name="past_outside_diagnostic_workup_y_n"]:checked')?.value || "";
  const cT = document.querySelector('input[name="cT"]:checked')?.value || "";
  const cN = document.querySelector('input[name="cN"]:checked')?.value || "";
  const nast_yes_no =document.querySelector('input[name="nast_yes_no"]:checked')?.value || "";
  const nutrition_counselling = document.querySelector('input[name="nutrition_counselling"]:checked')?.value || "";
  const pretest_counselling = document.querySelector('input[name="pretest_counselling"]:checked')?.value || "";
  const genetic_test = document.querySelector('input[name="genetic_test"]:checked')?.value || "";
  const posttest_counselling = document.querySelector('input[name="posttest_counselling"]:checked')?.value || "";
  const clinical_response = document.querySelector('input[name="clinical_response"]:checked')?.value || "";
  const onco_counselling = document.querySelector('input[name="onco_counselling"]:checked')?.value || "";
  const mid_nast_workup_y_n = document.querySelector('input[name="mid_nast_workup_y_n"]:checked')?.value || "";
  const mid_nast_mammogram_focality = document.querySelector('input[name="mid_nast_mammogram_focality"]:checked')?.value || "";
  const mid_nast_mammogram_clipping = document.querySelector('input[name="mid_nast_mammogram_clipping"]:checked')?.value || "";
  const mid_nast_modality = Array.from(document.querySelectorAll('input[name="mid_nast_modality"]:checked')).map(cb => cb.value);
  const mid_nast_mammogram_quadrant_location = Array.from(document.querySelectorAll('input[name="mid_nast_mammogram_quadrant_location"]:checked')).map(cb => cb.value);
  const mid_nast_cesm_focality = document.querySelector('input[name="mid_nast_cesm_focality"]:checked')?.value || "";
  const mid_nast_cesm_clipping = document.querySelector('input[name="mid_nast_cesm_clipping"]:checked')?.value || "";
  const mid_nast_dcis = document.querySelector('input[name="mid_nast_dcis"]:checked')?.value || "";
  const mid_nast_cesm_quadrant_location = Array.from(document.querySelectorAll('input[name="mid_nast_cesm_quadrant_location"]:checked')).map(cb => cb.value);
  const post_nast_workup_y_n = document.querySelector('input[name="post_nast_workup_y_n"]:checked')?.value || "";
  const post_nast_mammogram_focality = document.querySelector('input[name="post_nast_mammogram_focality"]:checked')?.value || "";
  const post_nast_mammogram_clipping = document.querySelector('input[name="post_nast_mammogram_clipping"]:checked')?.value || "";
  const post_nast_modality = Array.from(document.querySelectorAll('input[name="post_nast_modality"]:checked')).map(cb => cb.value);
  const post_nast_mammogram_quadrant_location = Array.from(document.querySelectorAll('input[name="post_nast_mammogram_quadrant_location"]:checked')).map(cb => cb.value);
  const post_nast_cesm_focality = document.querySelector('input[name="post_nast_cesm_focality"]:checked')?.value || "";
  const post_nast_cesm_clipping = document.querySelector('input[name="post_nast_cesm_clipping"]:checked')?.value || "";
  const post_nast_dcis = document.querySelector('input[name="post_nast_dcis"]:checked')?.value || "";
  const post_nast_cesm_quadrant_location = Array.from(document.querySelectorAll('input[name="post_nast_cesm_quadrant_location"]:checked')).map(cb => cb.value);
  const location_of_lesion_category =document.querySelector('input[name="location_of_lesion_category"]:checked')?.value || "";
  const breast_with_tumor_location_of_lesion = Array.from(document.querySelectorAll('input[name="breast_with_tumor_location_of_lesion"]:checked')).map(cb => cb.value);
  const type_of_surgery = Array.from(document.querySelectorAll('input[name="type_of_surgery"]:checked')).map(cb => cb.value);
  const surgery_classification = Array.from(document.querySelectorAll('input[name="surgery_classification"]:checked')).map(cb => cb.value);
  const nodes_excised_surgery = Array.from(document.querySelectorAll('input[name="nodes_excised_surgery"]:checked')).map(cb => cb.value);
  const radiation_received =document.querySelector('input[name="radiation_received"]:checked')?.value || "";
  const radiologyCheckboxes = document.querySelector('input[name="radiologyCheckboxes"]:checked')?.value || "";
  const otherInvestigationCheckboxes = document.querySelector('input[name="otherInvestigationCheckboxes"]:checked')?.value || "";
  const recurrence_status = document.querySelector('input[name="recurrence_status"]:checked')?.value || "";
  const recurrence_type = document.querySelector('input[name="recurrence_type"]:checked')?.value || "";
  const followup_status = document.querySelector('input[name="followup_status"]:checked')?.value || "";
  const complications = document.querySelector('input[name="complications"]:checked')?.value || "" ;
  const type_of_post_surgery_complication = Array.from(document.querySelectorAll('input[name="type_of_post_surgery_complication"]:checked')).map(cb => cb.value);
  const post_surgery_complication_grade = Array.from(document.querySelectorAll('input[name="post_surgery_complication_grade"]:checked')).map(cb => cb.value);
  const ast_given =document.querySelector('input[name="ast_given"]:checked')?.value || "";
  const focality_on_path =document.querySelector('input[name="focality_on_path"]:checked')?.value || "";
  const margin_positivity_frozen =document.querySelector('input[name="margin_positivity_frozen"]:checked')?.value || "";
  const pathological_tumor_response =document.querySelector('input[name="pathological_tumor_response"]:checked')?.value || "";
  const nodes_excised_sx_histopath = Array.from(document.querySelectorAll('input[name="nodes_excised_sx_histopath"]:checked')).map(cb => cb.value);

  fetch(`/casesummary/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      lesion_location,
      past_outside_diagnostic_workup_y_n,
      biopsy_diagnosis:convertToTextOrNull(document.getElementById('biopsy_diagnosis')?.value),
      chief_complaint_symptoms:convertToTextOrNull(document.getElementById('chief_complaint_symptoms')?.value),
      podw_mammogram:convertToTextOrNull(document.getElementById('podw_mammogram')?.value),
      podw_usg:convertToTextOrNull(document.getElementById('podw_usg')?.value),
      podw_petct:convertToTextOrNull(document.getElementById('podw_petct')?.value),
      podw_mri:convertToTextOrNull(document.getElementById('podw_mri')?.value),
      podw_ctscan:convertToTextOrNull(document.getElementById('podw_ctscan')?.value),
      podw_fnac:convertToTextOrNull(document.getElementById('podw_fnac')?.value),
      podw_biopsy:convertToTextOrNull(document.getElementById('podw_biopsy')?.value),
      podw_receptor_status:convertToTextOrNull(document.getElementById('podw_receptor_status')?.value),
      podw_other:convertToTextOrNull(document.getElementById('podw_other')?.value),
      podw_comments:convertToTextOrNull(document.getElementById('podw_comments')?.value),
      radiology_workup_mammogram:convertToTextOrNull(document.getElementById('radiology_workup_mammogram')?.value),
      radiology_workup_usg:convertToTextOrNull(document.getElementById('radiology_workup_usg')?.value),
      radiology_workup_cesm:convertToTextOrNull(document.getElementById('radiology_workup_cesm')?.value),
      radiology_workup_petct:convertToTextOrNull(document.getElementById('radiology_workup_petct')?.value),
      radiology_workup_mri:convertToTextOrNull(document.getElementById('radiology_workup_mri')?.value),
      radiology_workup_ctscan:convertToTextOrNull(document.getElementById('radiology_workup_ctscan')?.value),
      radiology_workup_other:convertToTextOrNull(document.getElementById('radiology_workup_other')?.value),
      radiology_workup_comments:convertToTextOrNull(document.getElementById('radiology_workup_comments')?.value),
      cN,
      cT,
      fnac_date:convertToDateOrNull(document.getElementById("fnac_date")?.value),
      biopsy_date: convertToDateOrNull(document.getElementById("biopsy_date")?.value),
      fnac_impression: convertToTextOrNull(document.getElementById('fnac_impression')?.value),
      biopsy_impression: convertToTextOrNull(document.getElementById('biopsy_impression')?.value),
      er_percent: convertToDecimalOrNull(document.getElementById('er_percent')?.value),
      pr_percent: convertToDecimalOrNull(document.getElementById('pr_percent')?.value),
      her2_percent: convertToDecimalOrNull(document.getElementById('her2_percent')?.value),
      fish_percent: convertToDecimalOrNull(document.getElementById('fish_percent')?.value),
      ki67_percent: convertToDecimalOrNull(document.getElementById('ki67_percent')?.value),
      er_status: convertToTextOrNull(document.getElementById('er_status')?.value),
      pr_status: convertToTextOrNull(document.getElementById('pr_status')?.value),
      her2_status: convertToTextOrNull(document.getElementById('her2_status')?.value),
      fish_status: convertToTextOrNull(document.getElementById('fish_status')?.value),
      receptor_comments: convertToTextOrNull(document.getElementById('receptor_comments')?.value),
      type_of_nast:convertToTextOrNull(document.getElementById('type_of_nast')?.value),
      nact_start: convertToDateOrNull(document.getElementById('nact_start')?.value),
      nact_end: convertToDateOrNull(document.getElementById('nact_end')?.value),
      nact_regimen: convertToTextOrNull(document.getElementById('nact_regimen')?.value),
      nact_frequency: convertToTextOrNull(document.getElementById('nact_frequency')?.value),
      naht_start: convertToDateOrNull(document.getElementById('naht_start')?.value),
      naht_end: convertToDateOrNull(document.getElementById('naht_end')?.value),
      naht_regimen: convertToTextOrNull(document.getElementById('naht_regimen')?.value),
      naht_frequency: convertToTextOrNull(document.getElementById('naht_frequency')?.value),
      nast_comments: convertToTextOrNull(document.getElementById('nast_comments')?.value),
      nast_yes_no,
      nutrition_counselling,
      pretest_counselling,
      genetic_test,
      posttest_counselling,
      clinical_response,
      onco_counselling,
      onco_psych_comments: convertToTextOrNull(document.getElementById('onco_psych_comments')?.value),
      nutrition_comments: convertToTextOrNull(document.getElementById('nutrition_comments')?.value),
      genetics_comments: convertToTextOrNull(document.getElementById('genetics_comments')?.value),
      genetic_test_date: convertToDateOrNull(document.getElementById('genetic_test_date')?.value),
      genetic_test_impression: convertToTextOrNull(document.getElementById('genetic_test_impression')?.value),
      shared_decision_making:convertToTextOrNull(document.getElementById('shared_decision_making')?.value),
      mid_nast_workup_y_n,
      mid_nast_modality,
      mid_nast_mammogram_date: convertToDateOrNull(document.getElementById("mid_nast_mammogram_date")?.value),
      mid_nast_mammogram_focality,
      mid_nast_mammogram_size: convertToTextOrNull(document.getElementById("mid_nast_mammogram_size")?.value),
      mid_nast_mammogram_nodes: convertToTextOrNull(document.getElementById("mid_nast_mammogram_nodes")?.value),
      mid_nast_mammogram_contralateral_side_findings: convertToTextOrNull(document.getElementById("mid_nast_mammogram_contralateral_side_findings")?.value),
      mid_nast_mammogram_clipping,
      mid_nast_mammogram_quadrant_location,
      mid_nast_mammogram_clock_position: convertToTextOrNull(document.getElementById("mid_nast_mammogram_clock_position")?.value),
      mid_nast_cesm_date: convertToDateOrNull(document.getElementById("mid_nast_cesm_date")?.value),
      mid_nast_cesm_focality,
      mid_nast_cesm_size: convertToTextOrNull(document.getElementById("mid_nast_cesm_size")?.value),
      mid_nast_cesm_nodes: convertToTextOrNull(document.getElementById("mid_nast_cesm_nodes")?.value),
      mid_nast_cesm_contralateral_side_findings: convertToTextOrNull(document.getElementById("mid_nast_cesm_contralateral_side_findings")?.value),
      mid_nast_cesm_clipping,
      mid_nast_cesm_quadrant_location,
      mid_nast_cesm_clock_position: convertToTextOrNull(document.getElementById("mid_nast_cesm_clock_position")?.value),
      mid_nast_extent_of_irregularity: convertToTextOrNull(document.getElementById("mid_nast_extent_of_irregularity")?.value),
      mid_nast_dcis,
      mid_nast_dcis_extent: convertToTextOrNull(document.getElementById("mid_nast_dcis_extent")?.value),
      mid_nast_workup_comments: convertToTextOrNull(document.getElementById("mid_nast_workup_comments")?.value),
      post_nast_workup_y_n,
      post_nast_modality,
      post_nast_mammogram_date: convertToDateOrNull(document.getElementById("post_nast_mammogram_date")?.value),
      post_nast_mammogram_focality,
      post_nast_mammogram_size: convertToTextOrNull(document.getElementById("post_nast_mammogram_size")?.value),
      post_nast_mammogram_nodes: convertToTextOrNull(document.getElementById("post_nast_mammogram_nodes")?.value),
      post_nast_mammogram_contralateral_side_findings: convertToTextOrNull(document.getElementById("post_nast_mammogram_contralateral_side_findings")?.value),
      post_nast_mammogram_clipping,
      post_nast_mammogram_quadrant_location,
      post_nast_mammogram_clock_position: convertToTextOrNull(document.getElementById("post_nast_mammogram_clock_position")?.value),
      post_nast_cesm_date: convertToDateOrNull(document.getElementById("post_nast_cesm_date")?.value),
      post_nast_cesm_focality,
      post_nast_cesm_size: convertToTextOrNull(document.getElementById("post_nast_cesm_size")?.value),
      post_nast_cesm_nodes: convertToTextOrNull(document.getElementById("post_nast_cesm_nodes")?.value),
      post_nast_cesm_contralateral_side_findings: convertToTextOrNull(document.getElementById("post_nast_cesm_contralateral_side_findings")?.value),
      post_nast_cesm_clipping,
      post_nast_cesm_quadrant_location,
      post_nast_cesm_clock_position: convertToTextOrNull(document.getElementById("post_nast_cesm_clock_position")?.value),
      post_nast_extent_of_irregularity: convertToTextOrNull(document.getElementById("post_nast_extent_of_irregularity")?.value),
      post_nast_dcis,
      post_nast_dcis_extent: convertToTextOrNull(document.getElementById("post_nast_dcis_extent")?.value),
      post_nast_workup_comments: convertToTextOrNull(document.getElementById("post_nast_workup_comments")?.value),
      surgery_notes: convertToTextOrNull(document.getElementById("surgery_notes")?.value),
      surgery_date: convertToTextOrNull(document.getElementById("surgery_date")?.value),
      hospital: convertToTextOrNull(document.getElementById("hospital")?.value),
      surgery_details_comments : convertToTextOrNull(document.getElementById("surgery_comments")?.value),
      location_of_lesion_category,
      breast_with_tumor_location_of_lesion,
      type_of_surgery,
      surgery_classification,
      nodes_excised_surgery,
      last_immediate_fup_date:convertToDateOrNull(document.getElementById("last_immediate_fup_date")?.value),
      next_immediate_fup_visit_date:convertToDateOrNull(document.getElementById("next_immediate_fup_visit_date")?.value),
      reason_complaint:convertToTextOrNull(document.getElementById("reason_complaint")?.value),
      clinician_advice: convertToTextOrNull(document.getElementById("clinician_advice")?.value),
      immediate_fup_comments: convertToTextOrNull(document.getElementById("immediate_fup_comments")?.value),
      last_annual_fup_date:convertToDateOrNull(document.getElementById("last_annual_fup_date")?.value),
      clinical_examination_findings:convertToTextOrNull(document.getElementById("clinical_examination_findings")?.value),
      radiation_start_date: convertToDateOrNull(document.getElementById('radiation_start_date')?.value),
      radiation_finish_date: convertToDateOrNull(document.getElementById('radiation_finish_date')?.value),
      name_of_hospital: convertToTextOrNull(document.getElementById('name_of_hospital')?.value),
      radiation_type: convertToTextOrNull(document.getElementById('radiation_type')?.value),
      radiation_received,
      rt_technique_3dcrt_fifimrt_rapidarc: convertToTextOrNull(document.getElementById('rt_technique_3dcrt_fifimrt_rapidarc')?.value),
      dose_fractionation_protocol_conventional_moderate: convertToTextOrNull(document.getElementById('dose_fractionation_protocol_conventional_moderate')?.value),
      boost_planning_technique_electron_3dcrt_rapidarc: convertToTextOrNull(document.getElementById('boost_planning_technique_electron_3dcrt_rapidarc')?.value),
      radiation_toxicity: convertToTextOrNull(document.getElementById('radiation_toxicity')?.value),
      radiation_comments: convertToTextOrNull(document.getElementById('radiation_comments')?.value),
      radiologyCheckboxes,
      radioDate: convertToDateOrNull(document.getElementById("radioDate")?.value),
      radioImpression: convertToTextOrNull(document.getElementById("radioImpression")?.value),
      otherInvestigationCheckboxes,
      otherTextInput: convertToTextOrNull(document.getElementById("otherTextInput")?.value),
      otherDate: convertToDateOrNull(document.getElementById("otherDate")?.value),
      otherImpression: convertToTextOrNull(document.getElementById("otherImpression")?.value),
      recurrence_status,
      recurrence_type,
      recurrence_date: convertToDateOrNull(document.getElementById("recurrence_date")?.value),
      followup_status,
      date_of_death: convertToDateOrNull(document.getElementById("date_of_death")?.value),
      followup_date: convertToDateOrNull(document.getElementById("followup_date")?.value),
      followup_comments: convertToTextOrNull(document.getElementById("followup_comments")?.value),
      complications,
      date_complication: convertToDateOrNull(document.getElementById('date_complication')?.value),
      type_of_post_surgery_complication,
      post_surgery_complication_grade,
      treatment_for_post_surgery_complication: convertToTextOrNull(document.getElementById('treatment_for_post_surgery_complication')?.value),
      complications_comments: convertToTextOrNull(document.getElementById('complications_comments')?.value),
      ast_given,
      type_of_ast:convertToTextOrNull(document.getElementById('type_of_ast')?.value),
      act_start_date: convertToDateOrNull(document.getElementById("act_start_date")?.value),
      act_end_date: convertToDateOrNull(document.getElementById("act_end_date")?.value),
      act_regimen: convertToTextOrNull(document.getElementById("act_regimen")?.value),
      act_frequency: convertToTextOrNull(document.getElementById("act_frequency")?.value),
      aht_start_date: convertToDateOrNull(document.getElementById("aht_start_date")?.value),
      aht_end_date: convertToDateOrNull(document.getElementById("aht_end_date")?.value),
      aht_regimen: convertToTextOrNull(document.getElementById("aht_regimen")?.value),
      aht_frequency: convertToTextOrNull(document.getElementById("aht_frequency")?.value),
      margin_positivity_frozen,
      focality_on_path,
      surgery_block_report_tumor_size:convertToNumberOrNull(document.getElementById('surgery_block_report_tumor_size')?.value),
      surgery_diagnosis:convertToTextOrNull(document.getElementById("surgery_diagnosis")?.value),
      surgery_block_report_grade:convertToTextOrNull(document.getElementById("surgery_block_report_grade")?.value),
      sx_block_report_lvi_percent_or_comments:convertToTextOrNull(document.getElementById("sx_block_report_lvi_percent_or_comments")?.value),
      surgery_block_report_perineural_invasion:convertToTextOrNull(document.getElementById("surgery_block_report_perineural_invasion")?.value),
      extra_nodal_extension:convertToTextOrNull(document.getElementById("extra_nodal_extension")?.value),
      pathological_tumor_response,
      nodes_excised_sx_histopath,
      palpable_no_of_nodes_removed:convertToNumberOrNull(document.getElementById("palpable_no_of_nodes_removed")?.value),
      palpable_no_of_nodes_positive:convertToNumberOrNull(document.getElementById("palpable_no_of_nodes_positive")?.value),
      surgery_block_report_sentinel_node_number_removed:convertToNumberOrNull(document.getElementById("surgery_block_report_sentinel_node_number_removed")?.value),
      surgery_block_report_sentinel_node_number_positive:convertToNumberOrNull(document.getElementById("surgery_block_report_sentinel_node_number_positive")?.value),
      surgery_block_report_axillary_node_number_removed:convertToNumberOrNull(document.getElementById("surgery_block_report_axillary_node_number_removed")?.value),
      surgery_block_report_axillary_node_number_positive:convertToNumberOrNull(document.getElementById("surgery_block_report_axillary_node_number_positive")?.value),
      other_no_of_nodes_removed:convertToNumberOrNull(document.getElementById("other_no_of_nodes_removed")?.value),
      other_no_of_nodes_positive:convertToNumberOrNull(document.getElementById("other_no_of_nodes_positive")?.value),
      surgery_histopath_comments:convertToTextOrNull(document.getElementById("surgery_histopath_comments")?.value),
      proms_annual_fup_rate:convertToTextOrNull(document.getElementById("proms_annual_fup_rate")?.value),
      proms_comments:convertToTextOrNull(document.getElementById("proms_comments")?.value),
    }) 
    }) 
  .then(response => {
    if (response.ok) {
      alert("Patient details added successfully!");
      loadsummary();
    } else {
      alert("Failed to add details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function loadsummary(){
    const patient_id = document.getElementById("p_id").innerText;
  fetch(`/casesummary/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient not found");
      }
      return response.json();
    })
    .then(data => {
      const setRadioValue = (name, value) => {
        const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
        if (radio) radio.checked = true;
      };
      const setCheckboxGroup = (name, values) => {
      const checkboxes = document.querySelectorAll(`input[name="${name}"]`);
      checkboxes.forEach(cb => {
      cb.checked = values.includes(cb.value);
      });
      };
      setCheckboxGroup("lesion_location",data.lesion_location || [])
      document.getElementById("biopsy_diagnosis").value=data.biopsy_diagnosis
      document.getElementById("chief_complaint_symptoms").value=data.chief_complaint_symptoms
      setRadioValue("past_outside_diagnostic_workup_y_n",data.past_outside_diagnostic_workup_y_n)
      document.getElementById("podw_mammogram").value=data.podw_mammogram
      document.getElementById("podw_usg").value=data.podw_usg
      document.getElementById("podw_petct").value=data.podw_petct
      document.getElementById("podw_mri").value=data.podw_mri
      document.getElementById("podw_ctscan").value=data.podw_ctscan
      document.getElementById("podw_fnac").value=data.podw_fnac
      document.getElementById("podw_biopsy").value=data.podw_biopsy
      document.getElementById("podw_receptor_status").value=data.podw_receptor_status
      document.getElementById("podw_other").value=data.podw_other
      document.getElementById("podw_comments").value=data.podw_comments
      document.getElementById("radiology_workup_mammogram").value=data.radiology_workup_mammogram
      document.getElementById("radiology_workup_usg").value=data.radiology_workup_usg
      document.getElementById("radiology_workup_ctscan").value=data.radiology_workup_ctscan
      document.getElementById("radiology_workup_cesm").value=data.radiology_workup_cesm
      document.getElementById("radiology_workup_petct").value=data.radiology_workup_petct
      document.getElementById("radiology_workup_mri").value=data.radiology_workup_mri
      document.getElementById("radiology_workup_other").value=data.radiology_workup_other
      document.getElementById("radiology_workup_comments").value=data.radiology_workup_comments
      setRadioValue("cT",data.cT)
      setRadioValue("cN",data.cN)
      document.getElementById("biopsy_date").value = data.fnac_date || "";
      document.getElementById("fnac_date").value = data.fnac_date || "";
      document.getElementById("biopsy_impression").value=data.biopsy_impression
      document.getElementById("fnac_impression").value=data.fnac_impression
      document.getElementById("er_status").value = data.er_status || "";
      document.getElementById("er_percent").value = data.er_percent !== null ? data.er_percent : "";
      document.getElementById("pr_status").value = data.pr_status || "";
      document.getElementById("pr_percent").value = data.pr_percent !== null ? data.pr_percent : "";
      document.getElementById("her2_status").value = data.her2_status || "";
      document.getElementById("her2_percent").value = data.her2_percent !== null ? data.her2_percent : "";
      document.getElementById("fish_status").value = data.fish_status || "";
      document.getElementById("fish_percent").value = data.fish_percent !== null ? data.fish_percent : "";
      document.getElementById("ki67_percent").value = data.ki67_percent !== null ? data.ki67_percent : "";
      document.getElementById("receptor_comments").value = data.receptor_comments || "";
      document.getElementById("type_of_nast").value = data.type_of_nast || "";
      document.getElementById("nact_start").value = data.nact_start || "";
      document.getElementById("nact_end").value = data.nact_end || "";
      document.getElementById("nact_regimen").value = data.nact_regimen || "";
      document.getElementById("nact_frequency").value = data.nact_frequency || "";
      document.getElementById("naht_start").value = data.naht_start || "";
      document.getElementById("naht_end").value = data.naht_end || "";
      document.getElementById("naht_regimen").value = data.naht_regimen || "";
      document.getElementById("naht_frequency").value = data.naht_frequency || "";
      document.getElementById("nast_comments").value = data.nast_comments || "";
      setRadioValue("nast_yes_no",data.nast_yes_no);
      setRadioValue("nutrition_counselling",data.nutrition_counselling);
      setRadioValue("pretest_counselling",data.pretest_counselling);
      setRadioValue("posttest_counselling",data.posttest_counselling);
      setRadioValue("genetic_test",data.genetic_test);
      setRadioValue("clinical_response",data.clinical_response);
      setRadioValue("onco_counselling",data.onco_counselling);
      document.getElementById("onco_psych_comments").value=data.onco_psych_comments || "";
      document.getElementById("nutrition_comments").value=data.nutrition_comments || "";
      document.getElementById("genetics_comments").value=data.genetics_comments || "";
      document.getElementById("genetic_test_date").value=data.genetic_test_date || "";
      document.getElementById("genetic_test_impression").value=data.genetic_test_impression || "";
      document.getElementById("shared_decision_making").value=data.shared_decision_making || "";
      setRadioValue("mid_nast_workup_y_n", data.mid_nast_workup_y_n);
      setCheckboxGroup("mid_nast_modality", data.mid_nast_modality || []);
      document.getElementById("mid_nast_mammogram_date").value = data.mid_nast_mammogram_date || "";
      setRadioValue("mid_nast_mammogram_focality", data.mid_nast_mammogram_focality);
      document.getElementById("mid_nast_mammogram_size").value = data.mid_nast_mammogram_size || "";
      document.getElementById("mid_nast_mammogram_nodes").value = data.mid_nast_mammogram_nodes || "";
      document.getElementById("mid_nast_mammogram_contralateral_side_findings").value = data.mid_nast_mammogram_contralateral_side_findings || "";
      setRadioValue("mid_nast_mammogram_clipping", data.mid_nast_mammogram_clipping || []);
      setCheckboxGroup("mid_nast_mammogram_quadrant_location", data.mid_nast_mammogram_quadrant_location);
      document.getElementById("mid_nast_mammogram_clock_position").value = data.mid_nast_mammogram_clock_position || "";
      setRadioValue("mid_nast_cesm_focality", data.mid_nast_cesm_focality);
      setRadioValue("mid_nast_cesm_clipping", data.mid_nast_cesm_clipping);
      setRadioValue("mid_nast_dcis", data.mid_nast_dcis);
      setCheckboxGroup("mid_nast_cesm_quadrant_location", data.mid_nast_cesm_quadrant_location || []);
      document.getElementById("mid_nast_cesm_date").value = data.mid_nast_cesm_date || "";
      document.getElementById("mid_nast_cesm_size").value = data.mid_nast_cesm_size || "";
      document.getElementById("mid_nast_cesm_nodes").value = data.mid_nast_cesm_nodes || "";
      document.getElementById("mid_nast_cesm_contralateral_side_findings").value = data.mid_nast_cesm_contralateral_side_findings || "";
      document.getElementById("mid_nast_cesm_clock_position").value = data.mid_nast_cesm_clock_position || "";
      document.getElementById("mid_nast_extent_of_irregularity").value = data.mid_nast_extent_of_irregularity || "";
      document.getElementById("mid_nast_dcis_extent").value = data.mid_nast_dcis_extent || "";
      document.getElementById("mid_nast_workup_comments").value = data.mid_nast_workup_comments || "";
      setRadioValue("post_nast_workup_y_n", data.post_nast_workup_y_n);
      setCheckboxGroup("post_nast_modality", data.post_nast_modality || []);
      document.getElementById("post_nast_mammogram_date").value = data.post_nast_mammogram_date || "";
      setRadioValue("post_nast_mammogram_focality", data.post_nast_mammogram_focality);
      document.getElementById("post_nast_mammogram_size").value = data.post_nast_mammogram_size || "";
      document.getElementById("post_nast_mammogram_nodes").value = data.post_nast_mammogram_nodes || "";
      document.getElementById("post_nast_mammogram_contralateral_side_findings").value = data.post_nast_mammogram_contralateral_side_findings || "";
      setRadioValue("post_nast_mammogram_clipping", data.post_nast_mammogram_clipping);
      setCheckboxGroup("post_nast_mammogram_quadrant_location", data.post_nast_mammogram_quadrant_location || []);
      document.getElementById("post_nast_mammogram_clock_position").value = data.post_nast_mammogram_clock_position || "";
      setRadioValue("post_nast_cesm_focality", data.post_nast_cesm_focality);
      setRadioValue("post_nast_cesm_clipping", data.post_nast_cesm_clipping);
      setRadioValue("post_nast_dcis", data.post_nast_dcis);
      setCheckboxGroup("post_nast_cesm_quadrant_location", data.post_nast_cesm_quadrant_location || []);
      document.getElementById("post_nast_cesm_date").value = data.post_nast_cesm_date || "";
      document.getElementById("post_nast_cesm_size").value = data.post_nast_cesm_size || "";
      document.getElementById("post_nast_cesm_nodes").value = data.post_nast_cesm_nodes || "";
      document.getElementById("post_nast_cesm_contralateral_side_findings").value = data.post_nast_cesm_contralateral_side_findings || "";
      document.getElementById("post_nast_cesm_clock_position").value = data.post_nast_cesm_clock_position || "";
      document.getElementById("post_nast_extent_of_irregularity").value = data.post_nast_extent_of_irregularity || "";
      document.getElementById("post_nast_dcis_extent").value = data.post_nast_dcis_extent || "";
      document.getElementById("post_nast_workup_comments").value = data.post_nast_workup_comments || "";
      document.getElementById("surgery_notes").value = data.surgery_notes || "";
      document.getElementById("surgery_date").value = data.surgery_date || "";
      setRadioValue("location_of_lesion_category", data.location_of_lesion_category);
      setCheckboxGroup("breast_with_tumor_location_of_lesion", data.breast_with_tumor_location_of_lesion || []);
      setCheckboxGroup("type_of_surgery", data.type_of_surgery || []);
      setCheckboxGroup("surgery_classification", data.surgery_classification || []);
      setCheckboxGroup("nodes_excised_surgery", data.nodes_excised_surgery || []);
      document.getElementById("hospital").value = data.hospital || "";
      document.getElementById("surgery_comments").value = data.surgery_comments || "";
      document.getElementById("last_immediate_fup_date").value = data.last_immediate_fup_date || "";
      document.getElementById("next_immediate_fup_visit_date").value = data.next_immediate_fup_visit_date || "";
      document.getElementById("reason_complaint").value = data.reason_complaint || "";
      document.getElementById("clinician_advice").value = data.clinician_advice || "";
      document.getElementById("immediate_fup_comments").value = data.immediate_fup_comments || "";
      document.getElementById("last_annual_fup_date").value = data.last_annual_fup_date || "";
      document.getElementById("clinical_examination_findings").value = data.clinical_examination_findings || "";
      setRadioValue("radiation_received", data.radiation_received);
      document.getElementById("radiation_start_date").value = data.radiation_start_date || "";
      document.getElementById("radiation_finish_date").value = data.radiation_finish_date || "";
      document.getElementById("name_of_hospital").value = data.name_of_hospital || "";
      document.getElementById("radiation_type").value = data.radiation_type || "";
      document.getElementById("rt_technique_3dcrt_fifimrt_rapidarc").value = data.rt_technique_3dcrt_fifimrt_rapidarc || "";
      document.getElementById("dose_fractionation_protocol_conventional_moderate").value = data.dose_fractionation_protocol_conventional_moderate || "";
      document.getElementById("boost_planning_technique_electron_3dcrt_rapidarc").value = data.boost_planning_technique_electron_3dcrt_rapidarc || "";
      document.getElementById("radiation_toxicity").value = data.radiation_toxicity || "";
      document.getElementById("radiation_comments").value = data.radiation_comments || "";
      setCheckboxGroup("radiologyCheckboxes",data.radiologyCheckboxes || []);
      document.getElementById("radioDate").value = data.radioDate || "";
      document.getElementById("radioImpression").value = data.radioImpression || "";
      setCheckboxGroup("otherInvestigationCheckboxes",data.otherInvestigationCheckboxes || []);
      document.getElementById("otherTextInput").value = data.otherTextInput || "";
      document.getElementById("otherDate").value = data.otherDate || "";
      document.getElementById("otherImpression").value = data.otherImpression || "";
      setRadioValue("recurrence_status", data.recurrence_status);
      setRadioValue("recurrence_type", data.recurrence_type);
      document.getElementById("recurrence_date").value = data.recurrence_date || "";
      setRadioValue("followup_status", data.followup_status);
      document.getElementById("date_of_death").value = data.date_of_death || "";
      document.getElementById("followup_date").value = data.followup_date || "";
      document.getElementById("followup_comments").value = data.followup_comments || "";
      setRadioValue("complications", data.complications);
      document.getElementById("date_complication").value = data.date_complication || "";
      setCheckboxGroup("type_of_post_surgery_complication",data.type_of_post_surgery_complication || []);
      setCheckboxGroup("post_surgery_complication_grade",data.post_surgery_complication_grade || []);
      document.getElementById("treatment_for_post_surgery_complication"),data.treatment_for_post_surgery_complication || "";
      document.getElementById("complications_comments"),data.complications_comments || "";
      setRadioValue("ast_given",data.ast_given);
      document.getElementById("type_of_ast").value = data.type_of_ast || "";
      document.getElementById("act_start_date").value = data.act_start_date || "";
      document.getElementById("act_end_date").value = data.act_end_date || "";
      document.getElementById("act_regimen").value = data.act_regimen || "";
      document.getElementById("act_frequency").value = data.act_frequency || "";
      document.getElementById("aht_start_date").value = data.aht_start_date || "";
      document.getElementById("aht_end_date").value = data.aht_end_date || "";
      document.getElementById("aht_regimen").value = data.aht_regimen || "";
      document.getElementById("aht_frequency").value = data.aht_frequency || "";
      document.getElementById("surgery_block_report_tumor_size").value = data.surgery_block_report_tumor_size || "";
      setRadioValue("focality_on_path",data.focality_on_path);
      setRadioValue("margin_positivity_frozen",data.margin_positivity_frozen);
      document.getElementById("surgery_diagnosis").value = data.surgery_diagnosis || "";
      document.getElementById("surgery_block_report_grade").value = data.surgery_block_report_grade || "";
      document.getElementById("sx_block_report_lvi_percent_or_comments").value = data.sx_block_report_lvi_percent_or_comments || "";
      document.getElementById("surgery_block_report_perineural_invasion").value = data.surgery_block_report_perineural_invasion || "";
      document.getElementById("extra_nodal_extension").value = data.extra_nodal_extension || "";
      setRadioValue("pathological_tumor_response",data.pathological_tumor_response);
      setCheckboxGroup("nodes_excised_sx_histopath",data.nodes_excised_sx_histopath || []);
      document.getElementById("palpable_no_of_nodes_removed").value = data.palpable_no_of_nodes_removed || "";
      document.getElementById("palpable_no_of_nodes_positive").value = data.palpable_no_of_nodes_positive || "";
      document.getElementById("surgery_block_report_sentinel_node_number_removed").value = data.surgery_block_report_sentinel_node_number_removed || "";
      document.getElementById("surgery_block_report_sentinel_node_number_positive").value = data.surgery_block_report_sentinel_node_number_positive || "";
      document.getElementById("surgery_block_report_axillary_node_number_removed").value = data.surgery_block_report_axillary_node_number_removed || "";
      document.getElementById("surgery_block_report_axillary_node_number_positive").value = data.surgery_block_report_axillary_node_number_positive || "";
      document.getElementById("other_no_of_nodes_removed").value = data.other_no_of_nodes_removed || "";
      document.getElementById("other_no_of_nodes_positive").value = data.other_no_of_nodes_positive || "";
      document.getElementById("surgery_histopath_comments").value = data.surgery_histopath_comments || "";
      document.getElementById("proms_annual_fup_rate").value=data.proms_annual_fup_rate || "";
      document.getElementById("proms_comments").value=data.proms_comments || "";
        })
    .catch(error => {
      console.error("Error loading patient data:", error);
    });
}

function flight_plan(event) {
  event.preventDefault();

  const patient_id = document.getElementById("p_id").innerText;

  const shared_decision_making = document.getElementById("decision_making")?.value || "";
  const notes_comments = document.getElementById("notes_comment")?.value || "";
  fetch(`/flight-plan/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken() 
    },
    body: JSON.stringify({
      shared_decision_making,
      notes_comments
    })
  })
    .then(response => {
      if (response.ok) {
        return response.json();
      } else {
        return response.json().then(data => {
          throw new Error(data.error || "Something went wrong");
        });
      }
    })
    .then(data => {
      alert("Flight Plan submitted successfully!");
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Error submitting Flight Plan: " + error.message);
    });
}

function loadFlightPlan() {
  const patient_id = document.getElementById("p_id").innerText;

  fetch(`/flight-plan/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Flight Plan not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("decision_making").value = data.shared_decision_making || "";
      document.getElementById("notes_comment").value = data.notes_comments || "";
      document.getElementById("flight_plan_image_preview").src = data.image_data_url || "";
    })
    .catch(error => {
      console.error("Error loading Flight Plan data:", error);
    });
}

function surgery_bcs(event){
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;
  const benign_case_type = document.querySelector('input[name="benign_case_type"]:checked')?.value || "";
  const surgery_classification = document.querySelector('input[name="surgery_classification"]:checked')?.value || "";
  const bcs_type = document.querySelector('input[name="bcs_type"]:checked')?.value || "";
  const conventional_surgery_type = document.querySelector('input[name="conventional_surgery_type"]:checked')?.value || "";
  const oncoplastic_surgery_type = document.querySelector('input[name="oncoplastic_surgery_type"]:checked')?.value || "";
  const oncoplastic_breast_size=document.querySelector('input[name="oncoplastic_breast_size"]:checked')?.value || "";
  const tumor_breast_ratio = document.querySelector('input[name="tumor_breast_ratio"]:checked')?.value || "";
  const ptosis_oncoplastic = document.querySelector('input[name="ptosis_oncoplastic"]:checked')?.value || "";
  const type_of_resection = document.querySelector('input[name="type_of_resection"]:checked')?.value || "";
  const resection_guidance = document.querySelector('input[name="resection_guidance"]:checked')?.value || "";
  const type_of_local_tissue_rearrangement = document.querySelector('input[name="type_of_local_tissue_rearrangement"]:checked')?.value || "";
  const tm_type = document.querySelector('input[name="tm_type"]:checked')?.value || "";
  const plan = document.querySelector('input[name="plan"]:checked')?.value || "";
  const nac_graft = document.querySelector('input[name="nac_graft"]:checked')?.value || "";
  const technique_used_l2 = document.querySelector('input[name="technique_used_l2"]:checked')?.value || "";
  const simple_pedicle_type = document.querySelector('input[name="simple_pedicle_type"]:checked')?.value || "";
  const complex_tumor_filled_type = document.querySelector('input[name="complex_tumor_filled_type"]:checked')?.value || "";
  const type_of_complex_primary_pedicle = document.querySelector('input[name="type_of_complex_primary_pedicle"]:checked')?.value || "";
  const type_of_complex_secondary_pedicle = document.querySelector('input[name="type_of_complex_secondary_pedicle"]:checked')?.value || "";
  const reduction_mammoplasty = document.querySelector('input[name="reduction_mammoplasty"]:checked')?.value || "";
  const technique_used_l2_bwtt = document.querySelector('input[name="technique_used_l2_bwtt"]:checked')?.value || "";
  const pedicle_used_bwot = document.querySelector('input[name="pedicle_used_bwot"]:checked')?.value || "";
  const nac_no_tumor = document.querySelector('input[name="nac_no_tumor"]:checked')?.value || "";
  const drains_used = document.querySelector('input[name="drains_used"]:checked')?.value || "";
  const pf_used_type = document.querySelector('input[name="pf_used_type"]:checked')?.value || "";
  const s_m_arterial_flap = document.querySelector('input[name="s_m_arterial_flap"]:checked')?.value || "";
  const flap_vascularity_assessed_by = document.querySelector('input[name="flap_vascularity_assessed_by"]:checked')?.value || "";
  const flap_assessment = document.querySelector('input[name="flap_assessment"]:checked')?.value || "";
  const tethering_skin = document.querySelector('input[name="tethering_skin"]:checked')?.value || "";
  const icg_perf = document.querySelector('input[name="icg_perf"]:checked')?.value || "";
  const type_of_contralateral_symmetrisation_surgery =document.querySelector('input[name="type_of_contralateral_symmetrisation_surgery"]:checked')?.value || "";
  const nodes_palpable =document.querySelector('input[name="nodes_palpable"]:checked')?.value || "";
  const sentinel_lymph_node_biopsy_guided_by =document.querySelector('input[name="sentinel_lymph_node_biopsy_guided_by"]:checked')?.value || "";
  const nodes_fnac_done =document.querySelector('input[name="nodes_fnac_done"]:checked')?.value || "";
  const nodes_fnac_status =document.querySelector('input[name="nodes_fnac_status"]:checked')?.value || "";
  const method_of_labelling_sentinel_node = document.querySelector('input[name="method_of_labelling_sentinel_node"]:checked')?.value || "";
  const specimen_mammography_done = document.querySelector('input[name="specimen_mammography_done"]:checked')?.value || "";
  const drain_insertion = document.querySelector('input[name="drain_insertion"]:checked')?.value || "";
  const cosmetic_score_lt_breast = document.querySelector('input[name="cosmetic_score_lt_breast"]:checked')?.value || "";
  const cosmetic_score_rt_breast = document.querySelector('input[name="cosmetic_score_rt_breast"]:checked')?.value || "";
  const complications = document.querySelector('input[name="complications"]:checked')?.value || "";
  const type_of_post_surgery_complication = Array.from(document.querySelectorAll('input[name="type_of_post_surgery_complication"]:checked')).map(cb => cb.value);
  const post_surgery_complication_grade = Array.from(document.querySelectorAll('input[name="post_surgery_complication_grade"]:checked')).map(cb => cb.value);
  const complication_category = document.querySelector('input[name="complication_category"]:checked')?.value || "";
  const treatment_type = document.querySelector('input[name="treatment_type"]:checked')?.value || "";
  const reexcision_or_immediate_resurgery = document.querySelector('input[name="reexcision_or_immediate_resurgery"]:checked')?.value || "";
  const nipple_areola_complex_bwt = document.querySelector('input[name="nipple_areola_complex_bwt"]:checked')?.value || "";
  const breast_without_tumor = document.querySelector('input[name="breast_without_tumor"]:checked')?.value || "";
  const second_quadrant_lesion_location_within_the_breast = Array.from(document.querySelectorAll('input[name="second_quadrant_lesion_location_within_the_breast"]:checked')).map(cb => cb.value);
  const lesion_location_within_the_breast = Array.from(document.querySelectorAll('input[name="lesion_location_within_the_breast"]:checked')).map(cb => cb.value);
  const breast_with_tumor_location_of_lesion = Array.from(document.querySelectorAll('input[name="breast_with_tumor_location_of_lesion"]:checked')).map(cb => cb.value);
  const location_of_lesion_category = document.querySelector('input[name="location_of_lesion_category"]:checked')?.value || "";
  const past_breast_surgical_history = document.querySelector('input[name="past_breast_surgical_history"]:checked')?.value || "";
  const hospital = document.querySelector('input[name="hospital"]:checked')?.value || "";
  const skin_incision_bwot = Array.from(document.querySelectorAll('input[name="skin_incision_bwot"]:checked')).map(cb => cb.value);
  const type_of_incision = Array.from(document.querySelectorAll('input[name="type_of_incision"]:checked')).map(cb => cb.value);
  const nodes_excised = Array.from(document.querySelectorAll('input[name="nodes_excised"]:checked')).map(cb => cb.value);
  const levels_of_lymph_nodes_excised  = Array.from(document.querySelectorAll('input[name="levels_of_lymph_nodes_excised"]:checked')).map(cb => cb.value);
  const breast_tumor_classification = Array.from(document.querySelectorAll('input[name="breast_tumor_classification"]:checked')).map(cb => cb.value);

  fetch(`/surgery_bcs/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      levels_of_lymph_nodes_excised,
      breast_without_tumor,
      breast_tumor_classification,
      second_quadrant_lesion_location_within_the_breast,
      lesion_location_within_the_breast,
      breast_with_tumor_location_of_lesion,
      location_of_lesion_category,
      past_breast_surgical_history,
      hospital,
      oncoplastic_breast_size,
      nipple_areola_complex_bwt,
      type_of_post_surgery_complication,
      post_surgery_complication_grade,
      complication_category,treatment_type,
      reexcision_or_immediate_resurgery,
      complications,
      cosmetic_score_rt_breast,
      cosmetic_score_lt_breast,
      specimen_mammography_done,
      drain_insertion,
      method_of_labelling_sentinel_node,
      benign_case_type,
      surgery_classification,
      bcs_type,
      conventional_surgery_type,
      oncoplastic_surgery_type,
      tumor_breast_ratio,
      ptosis_oncoplastic,
      type_of_resection,
      resection_guidance,
      type_of_local_tissue_rearrangement,
      tm_type,
      plan,
      nac_graft,
      technique_used_l2,
      simple_pedicle_type,
      complex_tumor_filled_type,
      type_of_complex_primary_pedicle,
      type_of_complex_secondary_pedicle,
      reduction_mammoplasty,
      technique_used_l2_bwtt,
      skin_incision_bwot,
      pedicle_used_bwot,
      nac_no_tumor,
      drains_used,
      pf_used_type,
      s_m_arterial_flap,
      flap_vascularity_assessed_by,
      flap_assessment,
      tethering_skin,
      icg_perf,
      type_of_incision,
      type_of_contralateral_symmetrisation_surgery,
      nodes_palpable,
      sentinel_lymph_node_biopsy_guided_by,
      nodes_fnac_done,
      nodes_fnac_status,
      nodes_excised,
      other_benign_case_type:convertToTextOrNull(document.getElementById('other_benign_case_type')?.value),
      nodes_excised_others:convertToTextOrNull(document.getElementById('nodes_excised_others')?.value),
      type_of_surgery:convertToTextOrNull(document.getElementById('type_of_surgery')?.value),
      weight_of_tumor_tissue_removed_cs:convertToTextOrNull(document.getElementById('weight_of_tumor_tissue_removed_cs')?.value),
      volume_of_tissue_specimen_removed_cs:convertToTextOrNull(document.getElementById('volume_of_tissue_specimen_removed_cs')?.value),
      volume_of_tumor_removed_cs:convertToTextOrNull(document.getElementById('volume_of_tumor_removed_cs')?.value),
      assessment_of_volume_to_be_replaced:convertToTextOrNull(document.getElementById('assessment_of_volume_to_be_replaced')?.value),
      volume_of_tissue_specimen_removed_os:convertToTextOrNull(document.getElementById('volume_of_tissue_specimen_removed_os')?.value),
      weight_of_tumor_tissue_removed_os:convertToTextOrNull(document.getElementById('weight_of_tumor_tissue_removed_os')?.value),
      volume_of_tumor_removed_os:convertToTextOrNull(document.getElementById('volume_of_tumor_removed_os')?.value),
      other_type_of_local_tissue:convertToTextOrNull(document.getElementById('other_type_of_local_tissue')?.value),
      complex_primary_others:convertToTextOrNull(document.getElementById('complex_primary_others')?.value),
      complex_secondary_others:convertToTextOrNull(document.getElementById('complex_secondary_others')?.value),
      sternal_notch_to_nipple_distance_cms_sx:convertToTextOrNull(document.getElementById('sternal_notch_to_nipple_distance_cms_sx')?.value),
      other_conventional_surgery_type: convertToTextOrNull(document.getElementById('other_conventional_surgery_type')?.value),
      dual_flap:convertToTextOrNull(document.getElementById('dual_flap')?.value),
      multiple_flap:convertToTextOrNull(document.getElementById('multiple_flap')?.value),
      no_of_flaps:convertToNumberOrNull(document.getElementById('no_of_flaps')?.value),
      no_of_perforators_used:convertToNumberOrNull(document.getElementById('no_of_perforators_used')?.value),
      size_of_flaps_cms:convertToNumberOrNull(document.getElementById('size_of_flaps_cms')?.value),
      weight_of_flap_gms:convertToNumberOrNull(document.getElementById('weight_of_flap_gms')?.value),
      flap_vascularity_others:convertToTextOrNull(document.getElementById('flap_vascularity_others')?.value),
      tumor_distance_from_nipple_sx:convertToNumberOrNull(document.getElementById('tumor_distance_from_nipple_sx')?.value),
      distance_from_im_crease_lower_quadrant_tumor_sx:convertToNumberOrNull(document.getElementById('distance_from_im_crease_lower_quadrant_tumor_sx')?.value),
      other_pf_sx_details:convertToTextOrNull(document.getElementById('other_pf_sx_details')?.value),
      perfusion_percentage:convertToTextOrNull(document.getElementById('perfusion_percentage')?.value),
      enter_the_data_if_any_other_incision_is_given:convertToTextOrNull(document.getElementById('enter_the_data_if_any_other_incision_is_given')?.value),
      type_of_contralateral_symmetrisation_others:convertToTextOrNull(document.getElementById('type_of_contralateral_symmetrisation_others')?.value),
      wt_vol_of_tissue_specimen_removed_gms_cc:convertToTextOrNull(document.getElementById('wt_vol_of_tissue_specimen_removed_gms_cc')?.value),
      sample_sent_for_frozen_biopsy:convertToTextOrNull(document.getElementById('sample_sent_for_frozen_biopsy')?.value),
      axillary_nodes_excised:convertToTextOrNull(document.getElementById('axillary_nodes_excised')?.value),
      axillary_nodes_positive:convertToTextOrNull(document.getElementById('axillary_nodes_positive')?.value),
      palpable_nodes_excised:convertToTextOrNull(document.getElementById('palpable_nodes_excised')?.value),
      palpable_nodes_positive:convertToTextOrNull(document.getElementById('palpable_nodes_positive')?.value),
      other_nodes_excised:convertToTextOrNull(document.getElementById('other_nodes_excised')?.value),
      other_nodes_positive:convertToTextOrNull(document.getElementById('other_nodes_positive')?.value),
      sentinel_nodes_excised:convertToTextOrNull(document.getElementById('sentinel_nodes_excised')?.value),
      sentinel_nodes_positive:convertToTextOrNull(document.getElementById('sentinel_nodes_positive')?.value),
      sentinel_label_others:convertToTextOrNull(document.getElementById('sentinel_label_others')?.value),
      hospital_stay_duration_days:convertToTextOrNull(document.getElementById('hospital_stay_duration_days')?.value),
      date_of_complications_reported:convertToDateOrNull(document.getElementById('date_of_complications_reported')?.value),
      comments:convertToTextOrNull(document.getElementById('comments')?.value),
      treatment_for_post_surgery_complication:convertToTextOrNull(document.getElementById('treatment_for_post_surgery_complication')?.value),
      clock_position_lesion1: convertToTextOrNull(document.getElementById('clock_position_lesion1')?.value),
      clock_position_of_lesion_2: convertToTextOrNull(document.getElementById('clock_position_of_lesion_2')?.value),
      surgery_notes: convertToTextOrNull(document.getElementById('surgery_notes')?.value),
      past_breast_surgical_history_details: convertToTextOrNull(document.getElementById('past_breast_surgical_history_details')?.value),
      diagnosis: convertToTextOrNull(document.getElementById('diagnosis')?.value),
      anaesthetist_name: convertToTextOrNull(document.getElementById('anaesthetist_name')?.value),
      surgery_date: convertToTextOrNull(document.getElementById('surgery_date')?.value),
      hospital_others: convertToTextOrNull(document.getElementById('hospital_others')?.value),
    }) 
    }) 
  .then(response => {
    if (response.ok) {
      alert("Patient details added successfully!");
      load_surgery();
    } else {
      alert("Failed to add details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function load_surgery(){
    const patient_id = document.getElementById("p_id").innerText;
  fetch(`/surgery_bcs/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient not found");
      }
      return response.json();
    })
    .then(data => {
      const setRadioValue = (name, value) => {
        const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
        if (radio) radio.checked = true;
      };
      const setCheckboxGroup = (name, values) => {
      const checkboxes = document.querySelectorAll(`input[name="${name}"]`);
      checkboxes.forEach(cb => {
      cb.checked = values.includes(cb.value);
      });
      };
      setCheckboxGroup("skin_incision_bwot", data.skin_incision_bwot || []);
      setRadioValue("benign_case_type", data.benign_case_type);
      setRadioValue("surgery_classification", data.surgery_classification);
      setRadioValue("bcs_type", data.bcs_type);
      setRadioValue("conventional_surgery_type", data.conventional_surgery_type);
      setRadioValue("oncoplastic_surgery_type", data.oncoplastic_surgery_type);
      setRadioValue("oncoplastic_breast_size", data.oncoplastic_breast_size);
      setRadioValue("tumor_breast_ratio", data.tumor_breast_ratio);
      setRadioValue("ptosis_oncoplastic", data.ptosis_oncoplastic);
      setRadioValue("type_of_resection", data.type_of_resection);
      setRadioValue("resection_guidance", data.resection_guidance);
      setRadioValue("type_of_local_tissue_rearrangement", data.type_of_local_tissue_rearrangement);
      setRadioValue("tm_type", data.tm_type);
      setRadioValue("plan", data.plan);
      setRadioValue("nac_graft", data.nac_graft);
      setRadioValue("technique_used_l2", data.technique_used_l2);
      setRadioValue("simple_pedicle_type", data.simple_pedicle_type);
      setCheckboxGroup("breast_tumor_classification",data.breast_tumor_classification || []);
      setRadioValue("complex_tumor_filled_type", data.complex_tumor_filled_type);
      setRadioValue("type_of_complex_primary_pedicle", data.type_of_complex_primary_pedicle);
      setRadioValue("type_of_complex_secondary_pedicle", data.type_of_complex_secondary_pedicle);
      setRadioValue("reduction_mammoplasty", data.reduction_mammoplasty);
      setRadioValue("technique_used_l2_bwtt", data.technique_used_l2_bwtt);
      setRadioValue("pedicle_used_bwot", data.pedicle_used_bwot);
      setRadioValue("nac_no_tumor", data.nac_no_tumor);
      setRadioValue("drains_used", data.drains_used);
      setRadioValue("pf_used_type", data.pf_used_type);
      document.getElementById("other_benign_case_type").value = data.other_benign_case_type || "";
      document.getElementById("type_of_surgery").value = data.type_of_surgery || "";
      document.getElementById("weight_of_tumor_tissue_removed_cs").value = data.weight_of_tumor_tissue_removed_cs || "";
      document.getElementById("volume_of_tissue_specimen_removed_cs").value = data.volume_of_tissue_specimen_removed_cs || "";
      document.getElementById("volume_of_tumor_removed_cs").value = data.volume_of_tumor_removed_cs || "";
      document.getElementById("assessment_of_volume_to_be_replaced").value = data.assessment_of_volume_to_be_replaced || "";
      document.getElementById("volume_of_tissue_specimen_removed_os").value = data.volume_of_tissue_specimen_removed_os || "";
      document.getElementById("weight_of_tumor_tissue_removed_os").value = data.weight_of_tumor_tissue_removed_os || "";
      document.getElementById("volume_of_tumor_removed_os").value = data.volume_of_tumor_removed_os || "";
      document.getElementById("other_type_of_local_tissue").value = data.other_type_of_local_tissue || "";
      document.getElementById("complex_primary_others").value = data.complex_primary_others || "";
      document.getElementById("complex_secondary_others").value = data.complex_secondary_others || "";
      document.getElementById("sternal_notch_to_nipple_distance_cms_sx").value = data.sternal_notch_to_nipple_distance_cms_sx || "";
      document.getElementById("other_conventional_surgery_type").value = data.other_conventional_surgery_type || "";
      setRadioValue("nipple_areola_complex_bwt",data.nipple_areola_complex_bwt);
      document.getElementById("dual_flap").value = data.dual_flap || "";
      document.getElementById("multiple_flap").value = data.multiple_flap || "";
      document.getElementById("no_of_flaps").value = data.no_of_flaps || "";
      document.getElementById("no_of_perforators_used").value = data.no_of_perforators_used || "";
      document.getElementById("size_of_flaps_cms").value = data.size_of_flaps_cms || "";
      document.getElementById("weight_of_flap_gms").value = data.weight_of_flap_gms || "";
      document.getElementById("flap_vascularity_others").value = data.flap_vascularity_others || "";
      document.getElementById("tumor_distance_from_nipple_sx").value = data.tumor_distance_from_nipple_sx || "";
      setRadioValue("s_m_arterial_flap", data.s_m_arterial_flap);
      setRadioValue("flap_vascularity_assessed_by", data.flap_vascularity_assessed_by);
      setRadioValue("flap_assessment", data.flap_assessment);
      setRadioValue("tethering_skin",data.tethering_skin);
      document.getElementById("other_pf_sx_details").value = data.other_pf_sx_details || "";
      document.getElementById("distance_from_im_crease_lower_quadrant_tumor_sx").value = data.distance_from_im_crease_lower_quadrant_tumor_sx || "";
      setRadioValue("icg_perf",data.icg_perf);
      document.getElementById("perfusion_percentage").value = data.perfusion_percentage || "";
      document.getElementById("enter_the_data_if_any_other_incision_is_given").value=data.enter_the_data_if_any_other_incision_is_given || "";
      setCheckboxGroup("type_of_incision",data.type_of_incision || []);
      document.getElementById("type_of_contralateral_symmetrisation_others").value = data.type_of_contralateral_symmetrisation_others || "";
      document.getElementById("wt_vol_of_tissue_specimen_removed_gms_cc").value = data.wt_vol_of_tissue_specimen_removed_gms_cc || "";
      document.getElementById("sample_sent_for_frozen_biopsy").value = data.sample_sent_for_frozen_biopsy || "";
      document.getElementById("nodes_excised_others").value = data.nodes_excised_others || "";
      setRadioValue("nodes_palpable", data.nodes_palpable);
      setRadioValue("sentinel_lymph_node_biopsy_guided_by", data.sentinel_lymph_node_biopsy_guided_by);
      setRadioValue("nodes_fnac_done", data.nodes_fnac_done);
      setRadioValue("nodes_fnac_status", data.nodes_fnac_status);
      setCheckboxGroup("nodes_excised",data.nodes_excised || []);
      document.getElementById("axillary_nodes_excised").value=data.axillary_nodes_excised || "";
      document.getElementById("axillary_nodes_positive").value=data.axillary_nodes_excised || "";
      document.getElementById("other_nodes_excised").value=data.other_nodes_excised || "";
      document.getElementById("other_nodes_positive").value=data.other_nodes_excised || "";
      document.getElementById("palpable_nodes_excised").value=data.palpable_nodes_excised || "";
      document.getElementById("palpable_nodes_positive").value=data.palpable_nodes_excised || "";
      document.getElementById("sentinel_nodes_excised").value=data.sentinel_nodes_excised || "";
      document.getElementById("sentinel_nodes_positive").value=data.sentinel_nodes_positive|| "";
      setCheckboxGroup("levels_of_lymph_nodes_excised",data.levels_of_lymph_nodes_excised || []);
      setRadioValue("method_of_labelling_sentinel_node",data.method_of_labelling_sentinel_node);
      document.getElementById("sentinel_label_others").value=data.sentinel_label_others|| "";
      setRadioValue("drain_insertion",data.drain_insertion);
      setRadioValue("specimen_mammography_done",data.specimen_mammography_done);
      setRadioValue("cosmetic_score_lt_breast",data.cosmetic_score_lt_breast);
      setRadioValue("cosmetic_score_rt_breast",data.cosmetic_score_rt_breast);
      setRadioValue("complications",data.complications);
      document.getElementById("hospital_stay_duration_days").value=data.hospital_stay_duration_days || "";
      document.getElementById("date_of_complications_reported").value=data.date_of_complications_reported ||"";
      setCheckboxGroup("type_of_post_surgery_complication", data.type_of_post_surgery_complication || []);
      setCheckboxGroup("post_surgery_complication_grade", data.post_surgery_complication_grade || []);
      setRadioValue("complication_category", data.complication_category);
      setRadioValue("treatment_type", data.treatment_type);
      setRadioValue("reexcision_or_immediate_resurgery", data.reexcision_or_immediate_resurgery);
      document.getElementById("treatment_for_post_surgery_complication").value=data.treatment_for_post_surgery_complication ||"";
      document.getElementById("comments").value=data.comments||"";
      setRadioValue("type_of_contralateral_symmetrisation_surgery",data.type_of_contralateral_symmetrisation_surgery);
      document.getElementById("clock_position_lesion1").value = data.clock_position_lesion1 || "";
      document.getElementById("clock_position_of_lesion_2").value = data.clock_position_of_lesion_2 || "";
      document.getElementById("past_breast_surgical_history_details").value = data.past_breast_surgical_history_details || "";
      document.getElementById("diagnosis").value = data.diagnosis || "";
      document.getElementById("anaesthetist_name").value = data.anaesthetist_name || "";
      document.getElementById("surgery_notes").value = data.surgery_notes || "";
      document.getElementById("surgery_date").value = data.surgery_date || "";
      document.getElementById("hospital_others").value = data.hospital_others || "";
      setRadioValue("hospital",data.hospital);
      setRadioValue("past_breast_surgical_history",data.past_breast_surgical_history);
      setRadioValue("location_of_lesion_category",data.location_of_lesion_category);
      setRadioValue("breast_without_tumor",data.breast_without_tumor);
      setCheckboxGroup("second_quadrant_lesion_location_within_the_breast",data.second_quadrant_lesion_location_within_the_breast || []);
      setCheckboxGroup("lesion_location_within_the_breast",data.lesion_location_within_the_breast || []);
      setCheckboxGroup("breast_with_tumor_location_of_lesion",data.breast_with_tumor_location_of_lesion || []);
     })
    .catch(error => {
      console.error("Error loading patient data:", error);
    });
}

function genetics(event){
  event.preventDefault();
    const patient_id = document.getElementById("p_id").innerText;
    fetch(`/genetics/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
    file_number: convertToTextOrNull(document.getElementById('file_number')?.value),
    patient_name: convertToTextOrNull(document.getElementById('patient_name')?.value),
    gender: convertToTextOrNull(document.getElementById('gender')?.value),
    age_of_diagnosis: convertToTextOrNull(document.getElementById('age_of_diagnosis')?.value),
    subtype: convertToTextOrNull(document.getElementById('subtype')?.value),
    report_id: convertToTextOrNull(document.getElementById('report_id')?.value),
    breast_cancer_treatment_stage: convertToTextOrNull(document.getElementById('breast_cancer_treatment_stage')?.value),
    indication_test: convertToTextOrNull(document.getElementById('indication_test')?.value),
    pre_test_counsell_y_n: convertToTextOrNull(document.getElementById('pre_test_counsell_y_n')?.value),
    counselling_date: convertToDateOrNull(document.getElementById('counselling_date')?.value),
    sample_collection_date: convertToDateOrNull(document.getElementById('sample_collection_date')?.value),
    test_report_date: convertToDateOrNull(document.getElementById('test_report_date')?.value),
    test_centre_1: convertToTextOrNull(document.getElementById('test_centre_1')?.value),
    test_type_1: convertToTextOrNull(document.getElementById('test_type_1')?.value),
    test_id: convertToTextOrNull(document.getElementById('test_id')?.value),
    consent_test: convertToTextOrNull(document.getElementById('consent_test')?.value),
    mutated_genes: convertToTextOrNull(document.getElementById('mutated_genes')?.value),
    pathogenic_mutation_y_n: convertToTextOrNull(document.getElementById('pathogenic_mutation_y_n')?.value),
    pathogenic_mutated_gene: convertToTextOrNull(document.getElementById('pathogenic_mutated_gene')?.value),
    post_test_counselling_requirement_y_n_p: convertToTextOrNull(document.getElementById('post_test_counselling_requirement_y_n_p')?.value),
    date_post_counselling: convertToTextOrNull(document.getElementById('date_post_counselling')?.value),
    primary_cancer_diagnosis: convertToTextOrNull(document.getElementById('primary_cancer_diagnosis')?.value),
    sample_type: convertToTextOrNull(document.getElementById('sample_type')?.value),
    project_yes_no: convertToTextOrNull(document.getElementById('project_yes_no')?.value),
    comments: convertToTextOrNull(document.getElementById('comments')?.value),
    file_path_reports: convertToTextOrNull(document.getElementById('file_path_reports')?.value),
    pedigree_register: convertToTextOrNull(document.getElementById('pedigree_register')?.value),
    cascade_id: convertToTextOrNull(document.getElementById('cascade_id')?.value),
    gene_mutated: convertToTextOrNull(document.getElementById("gene_mutated")?.value),
    chromosome_genomice_coord: convertToTextOrNull(document.getElementById("chromosome_genomice_coord")?.value),
    cdna_change: convertToTextOrNull(document.getElementById("cdna_change")?.value),
    protein_hugo: convertToTextOrNull(document.getElementById("protein_hugo")?.value),
    region_affected: convertToTextOrNull(document.getElementById("region_affected")?.value),
    type_mutation: convertToTextOrNull(document.getElementById("type_mutation")?.value),
    zygosity: convertToTextOrNull(document.getElementById("zygosity")?.value),
    primary_classification: convertToTextOrNull(document.getElementById("primary_classification")?.value),
    mrna_reference: convertToTextOrNull(document.getElementById("mrna_reference")?.value),
    reclassification_y_n: convertToTextOrNull(document.getElementById("reclassification_y_n")?.value),
    reclassified_class: convertToTextOrNull(document.getElementById("reclassified_class")?.value),
    reclassified_report_date: convertToDateOrNull(document.getElementById("reclassified_report_date")?.value),
    test_centre_2: convertToTextOrNull(document.getElementById("test_centre_2")?.value),
    test_type_2: convertToTextOrNull(document.getElementById("test_type_2")?.value),
    test_code: convertToTextOrNull(document.getElementById("test_code")?.value),
    genes: convertToTextOrNull(document.getElementById("genes")?.value),
    secondary_genes: convertToTextOrNull(document.getElementById("secondary_genes")?.value),
    sequencing_type: convertToTextOrNull(document.getElementById("sequencing_type")?.value),
    data_versions: convertToTextOrNull(document.getElementById("data_versions")?.value),
    index_cascade_relationship_degree: convertToTextOrNull(document.getElementById("index_cascade_relationship_degree")?.value),
    index_cascade_relationship: convertToTextOrNull(document.getElementById("index_cascade_relationship")?.value),
    index_cascade_relationship_maternal_paternal: convertToTextOrNull(document.getElementById("index_cascade_relationship_maternal_paternal")?.value),
    family_history_cancer: convertToTextOrNull(document.getElementById("family_history_cancer")?.value),
    }) 
    }) 
  .then(response => {
    if (response.ok) {
      alert("Patient details added successfully!");
      load_genetics();
    } else {
      alert("Failed to add details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function load_genetics(){
    const patient_id = document.getElementById("p_id").innerText;
  fetch(`/genetics/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("file_number").value = data.file_number || "";
      document.getElementById("patient_name").value = data.patient_name || "";
      document.getElementById("gender").value = data.gender || "";
      document.getElementById("age_of_diagnosis").value = data.age_of_diagnosis || "";
      document.getElementById("subtype").value = data.subtype || "";
      document.getElementById("report_id").value = data.report_id || "";
      document.getElementById("breast_cancer_treatment_stage").value = data.breast_cancer_treatment_stage || "";
      document.getElementById("indication_test").value = data.indication_test || "";
      document.getElementById("pre_test_counsell_y_n").value = data.pre_test_counsell_y_n || "";
      document.getElementById("counselling_date").value = data.counselling_date || "";
      document.getElementById("sample_collection_date").value = data.sample_collection_date || "";
      document.getElementById("test_report_date").value = data.test_report_date || "";
      document.getElementById("test_centre_1").value = data.test_centre_1 || "";
      document.getElementById("test_type_1").value = data.test_type_1 || "";
      document.getElementById("test_id").value = data.test_id || "";
      document.getElementById("consent_test").value = data.consent_test || "";
      document.getElementById("mutated_genes").value = data.mutated_genes || "";
      document.getElementById("pathogenic_mutation_y_n").value = data.pathogenic_mutation_y_n || "";
      document.getElementById("pathogenic_mutated_gene").value = data.pathogenic_mutated_gene || "";
      document.getElementById("post_test_counselling_requirement_y_n_p").value = data.post_test_counselling_requirement_y_n_p || "";
      document.getElementById("date_post_counselling").value = data.date_post_counselling || "";
      document.getElementById("primary_cancer_diagnosis").value = data.primary_cancer_diagnosis || "";
      document.getElementById("sample_type").value = data.sample_type || "";
      document.getElementById("project_yes_no").value = data.project_yes_no || "";
      document.getElementById("comments").value = data.comments || "";
      document.getElementById("file_path_reports").value = data.file_path_reports || "";
      document.getElementById("pedigree_register").value = data.pedigree_register || "";
      document.getElementById("cascade_id").value = data.cascade_id || "";
      document.getElementById("gene_mutated").value = data.gene_mutated || "";
      document.getElementById("chromosome_genomice_coord").value = data.chromosome_genomice_coord || "";
      document.getElementById("cdna_change").value = data.cdna_change || "";
      document.getElementById("protein_hugo").value = data.protein_hugo || "";
      document.getElementById("region_affected").value = data.region_affected || "";
      document.getElementById("type_mutation").value = data.type_mutation || "";
      document.getElementById("zygosity").value = data.zygosity || "";
      document.getElementById("primary_classification").value = data.primary_classification || "";
      document.getElementById("mrna_reference").value = data.mrna_reference || "";
      document.getElementById("reclassification_y_n").value = data.reclassification_y_n || "";
      document.getElementById("reclassified_class").value = data.reclassified_class || "";
      document.getElementById("reclassified_report_date").value = data.reclassified_report_date || "";
      document.getElementById("test_centre_2").value = data.test_centre_2 || "";
      document.getElementById("test_type_2").value = data.test_type_2 || "";
      document.getElementById("test_code").value = data.test_code || "";
      document.getElementById("genes").value = data.genes || "";
      document.getElementById("secondary_genes").value = data.secondary_genes || "";
      document.getElementById("sequencing_type").value = data.sequencing_type || "";
      document.getElementById("data_versions").value = data.data_versions || "";
      document.getElementById("index_cascade_relationship_degree").value = data.index_cascade_relationship_degree || "";
      document.getElementById("index_cascade_relationship").value = data.index_cascade_relationship || "";
      document.getElementById("index_cascade_relationship_maternal_paternal").value = data.index_cascade_relationship_maternal_paternal || "";
      document.getElementById("family_history_cancer").value = data.family_history_cancer || "";
     })
    .catch(error => {
      console.error("Error loading patient data:", error);
    });
}
function radiology(event) {
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;

  fetch(`/radiology/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken(),
    },
    body: JSON.stringify({
      surgery_date: convertToDateOrNull(document.getElementById('surgery_date')?.value),
      lesion_location: convertToTextOrNull(document.getElementById('lesion_location')?.value),
      pre_and_post_surgery: convertToTextOrNull(document.getElementById('pre_and_post_surgery')?.value),
      tomography_y_n: convertToTextOrNull(document.getElementById('tomography_y_n')?.value),
      modality: convertToTextOrNull(document.getElementById('modality')?.value),
      mammography: convertToTextOrNull(document.getElementById('mammography')?.value),
      mammography_date: convertToDateOrNull(document.getElementById('mammography_date')?.value),
      mammography_place: convertToTextOrNull(document.getElementById('mammography_place')?.value),
      mammography_indication: convertToTextOrNull(document.getElementById('mammography_indication')?.value),
      mammography_breast: convertToTextOrNull(document.getElementById('mammography_breast')?.value),
      mammography_mass_number: convertToTextOrNull(document.getElementById('mammography_mass_number')?.value),
      mammography_mass_location_1: convertToTextOrNull(document.getElementById('mammography_mass_location_1')?.value),
      mammography_mass_location_2: convertToTextOrNull(document.getElementById('mammography_mass_location_2')?.value),
      mammography_mass_shape: convertToTextOrNull(document.getElementById('mammography_mass_shape')?.value),
      mammography_mass_margin: convertToTextOrNull(document.getElementById('mammography_mass_margin')?.value),
      mammography_mass_nipple_cm: convertToTextOrNull(document.getElementById('mammography_mass_nipple_cm')?.value),
      mammography_mass_size: convertToTextOrNull(document.getElementById('mammography_mass_size')?.value),
      mammography_mass_size_unit: convertToTextOrNull(document.getElementById('mammography_mass_size_unit')?.value),
      mammography_calcification_number: convertToTextOrNull(document.getElementById('mammography_calcification_number')?.value),
      mammography_calcification_location: convertToTextOrNull(document.getElementById('mammography_calcification_location')?.value),
      mammography_calcification_type: convertToTextOrNull(document.getElementById('mammography_calcification_type')?.value),
      mammography_calcification_comments: convertToTextOrNull(document.getElementById('mammography_calcification_comments')?.value),
      mammography_skin_involvement: convertToTextOrNull(document.getElementById('mammography_skin_involvement')?.value),
      density_on_mmg: convertToTextOrNull(document.getElementById('density_on_mmg')?.value),
      mammography_node_description: convertToTextOrNull(document.getElementById('mammography_node_description')?.value),
      mammography_node_size: convertToTextOrNull(document.getElementById('mammography_node_size')?.value),
      mammography_node_size_unit: convertToTextOrNull(document.getElementById('mammography_node_size_unit')?.value),
      mammography_birad: convertToTextOrNull(document.getElementById('mammography_birad')?.value),
      mammography_impression: convertToTextOrNull(document.getElementById('mammography_impression')?.value),
      sonography_status: convertToTextOrNull(document.getElementById('sonography_status')?.value),
      sono_date: convertToDateOrNull(document.getElementById('sono_date')?.value),
      sono_breast: convertToTextOrNull(document.getElementById('sono_breast')?.value),
      sono_mass: convertToTextOrNull(document.getElementById('sono_mass')?.value),
      sono_mass_number: convertToTextOrNull(document.getElementById('sono_mass_number')?.value),
      sono_mass_location_1: convertToTextOrNull(document.getElementById('sono_mass_location_1')?.value),
      sono_mass_location_2: convertToTextOrNull(document.getElementById('sono_mass_location_2')?.value),
      sono_mass_clock_1: convertToTextOrNull(document.getElementById('sono_mass_clock_1')?.value),
      sono_mass_clock_2: convertToTextOrNull(document.getElementById('sono_mass_clock_2')?.value),
      sono_mass_shape: convertToTextOrNull(document.getElementById('sono_mass_shape')?.value),
      sono_mass_margin: convertToTextOrNull(document.getElementById('sono_mass_margin')?.value),
      sono_mass_echo: convertToTextOrNull(document.getElementById('sono_mass_echo')?.value),
      sono_mass_size: convertToTextOrNull(document.getElementById('sono_mass_size')?.value),
      sono_mass_size_unit: convertToTextOrNull(document.getElementById('sono_mass_size_unit')?.value),
      sono_calc: convertToTextOrNull(document.getElementById('sono_calc')?.value),
      sono_calc_type: convertToTextOrNull(document.getElementById('sono_calc_type')?.value),
      sono_vascularity: convertToTextOrNull(document.getElementById('sono_vascularity')?.value),
      sono_birad: convertToTextOrNull(document.getElementById('sono_birad')?.value),
      sono_node_description: convertToTextOrNull(document.getElementById('sono_node_description')?.value),
      sono_node_size: convertToTextOrNull(document.getElementById('sono_node_size')?.value),
      sono_node_size_unit: convertToTextOrNull(document.getElementById('sono_node_size_unit')?.value),
      sono_impression: convertToTextOrNull(document.getElementById('sono_impression')?.value),
      cem: convertToTextOrNull(document.getElementById('cem')?.value),
      diagnostic_cem_yes_no: convertToTextOrNull(document.getElementById('diagnostic_cem_yes_no')?.value),
      post_nast_cem_yes_no: convertToTextOrNull(document.getElementById('post_nast_cem_yes_no')?.value),
      cem_date: convertToDateOrNull(document.getElementById('cem_date')?.value),
      cem_place: convertToTextOrNull(document.getElementById('cem_place')?.value),
      cem_indication: convertToTextOrNull(document.getElementById('cem_indication')?.value),
      cem_breast: convertToTextOrNull(document.getElementById('cem_breast')?.value),
      cem_mass_number: convertToTextOrNull(document.getElementById('cem_mass_number')?.value),
      cem_mass_location_1: convertToTextOrNull(document.getElementById('cem_mass_location_1')?.value),
      cem_mass_location_2: convertToTextOrNull(document.getElementById('cem_mass_location_2')?.value),
      cem_mass_clock_1: convertToTextOrNull(document.getElementById('cem_mass_clock_1')?.value),
      cem_mass_clock_2: convertToTextOrNull(document.getElementById('cem_mass_clock_2')?.value),
      cem_mass_shape: convertToTextOrNull(document.getElementById('cem_mass_shape')?.value),
      cem_mass_margin: convertToTextOrNull(document.getElementById('cem_mass_margin')?.value),
      cem_mass_nipple_cm: convertToTextOrNull(document.getElementById('cem_mass_nipple_cm')?.value),
      cem_mass_size: convertToTextOrNull(document.getElementById('cem_mass_size')?.value),
      cem_mass_size_unit: convertToTextOrNull(document.getElementById('cem_mass_size_unit')?.value),
      cem_calcification_number: convertToTextOrNull(document.getElementById('cem_calcification_number')?.value),
      cem_calcification_location: convertToTextOrNull(document.getElementById('cem_calcification_location')?.value),
      cem_calcification_type: convertToTextOrNull(document.getElementById('cem_calcification_type')?.value),
      cem_calcification_comments: convertToTextOrNull(document.getElementById('cem_calcification_comments')?.value),
      cem_skin_involvement: convertToTextOrNull(document.getElementById('cem_skin_involvement')?.value),
      cem_node_description: convertToTextOrNull(document.getElementById('cem_node_description')?.value),
      cem_node_size: convertToTextOrNull(document.getElementById('cem_node_size')?.value),
      cem_node_size_unit: convertToTextOrNull(document.getElementById('cem_node_size_unit')?.value),
      cem_birad: convertToTextOrNull(document.getElementById('cem_birad')?.value),
      cem_impression: convertToTextOrNull(document.getElementById('cem_impression')?.value),
      longest_dimension_pre_nact: convertToTextOrNull(document.getElementById('longest_dimension_pre_nact')?.value),
      longest_dimension_unit: convertToTextOrNull(document.getElementById('longest_dimension_unit')?.value),
      radiology_lesion_size_from: convertToTextOrNull(document.getElementById('radiology_lesion_size_from')?.value),
      ct: convertToTextOrNull(document.getElementById('ct')?.value),
      nodal_burden: convertToTextOrNull(document.getElementById('nodal_burden')?.value),
      cn: convertToTextOrNull(document.getElementById('cn')?.value),
      clinical_stage: convertToTextOrNull(document.getElementById('clinical_stage')?.value),
      radiological_focality: convertToTextOrNull(document.getElementById('radiological_focality')?.value),
      pre_op_wire_localisation_yes_no: convertToTextOrNull(document.getElementById('pre_op_wire_localisation_yes_no')?.value),
      pet_scan_date: convertToDateOrNull(document.getElementById('pet_scan_date')?.value),
      pet_general_findings: convertToTextOrNull(document.getElementById('pet_general_findings')?.value),
      pet_impression: convertToTextOrNull(document.getElementById('pet_impression')?.value),
      pet_recurrence_yes_no: convertToTextOrNull(document.getElementById('pet_recurrence_yes_no')?.value),
      pet_distant_metastasis: convertToTextOrNull(document.getElementById('pet_distant_metastasis')?.value),
      pet_breast_nodes_description: convertToTextOrNull(document.getElementById('pet_breast_nodes_description')?.value),
      mri_status: convertToTextOrNull(document.getElementById('mri_status')?.value),
      date_mri: convertToDateOrNull(document.getElementById('date_mri')?.value),
      accession_number_mri: convertToTextOrNull(document.getElementById('accession_number_mri')?.value),
      mri_breast: convertToTextOrNull(document.getElementById('mri_breast')?.value),
      fibroglandular_tissue_mri: convertToTextOrNull(document.getElementById('fibroglandular_tissue_mri')?.value),
      background_paranchymal_enhancement_level_mri: convertToTextOrNull(document.getElementById('background_paranchymal_enhancement_level_mri')?.value),
      background_paranchymal_enhancement_symmetry_mri: convertToTextOrNull(document.getElementById('background_paranchymal_enhancement_symmetry_mri')?.value),
      focus_mri: convertToTextOrNull(document.getElementById('focus_mri')?.value),
      mass_mri: convertToTextOrNull(document.getElementById('mass_mri')?.value),
      number_mass_mri: convertToTextOrNull(document.getElementById('number_mass_mri')?.value),
      mass_location_mri: convertToTextOrNull(document.getElementById('mass_location_mri')?.value),
      mass_shape_mri: convertToTextOrNull(document.getElementById('mass_shape_mri')?.value),
      mass_margin_mri: convertToTextOrNull(document.getElementById('mass_margin_mri')?.value),
      mass_internal_enhancement_char_mri: convertToTextOrNull(document.getElementById('mass_internal_enhancement_char_mri')?.value),
      asso_features_nipple_retraction_mri: convertToTextOrNull(document.getElementById('asso_features_nipple_retraction_mri')?.value),
      asso_features_nipple_invasion_mri: convertToTextOrNull(document.getElementById('asso_features_nipple_invasion_mri')?.value),
      asso_features_skin_retraction_mri: convertToTextOrNull(document.getElementById('asso_features_skin_retraction_mri')?.value),
      asso_features_skin_thickening_mri: convertToTextOrNull(document.getElementById('asso_features_skin_thickening_mri')?.value),
      asso_features_axillary_adenopathy_mri: convertToTextOrNull(document.getElementById('asso_features_axillary_adenopathy_mri')?.value),
      asso_features_pectoralismuscle_invasion_mri: convertToTextOrNull(document.getElementById('asso_features_pectoralismuscle_invasion_mri')?.value),
      asso_features_chestwall_invasion_mri: convertToTextOrNull(document.getElementById('asso_features_chestwall_invasion_mri')?.value),
      asso_features_architectural_distortion_mri: convertToTextOrNull(document.getElementById('asso_features_architectural_distortion_mri')?.value),
      asso_features_skin_invasion_mri: convertToTextOrNull(document.getElementById('asso_features_skin_invasion_mri')?.value),
      fat_lesion_mri: convertToTextOrNull(document.getElementById('fat_lesion_mri')?.value),
      kinetics_initial_mri: convertToTextOrNull(document.getElementById('kinetics_initial_mri')?.value),
      kinetics_delayed_mri: convertToTextOrNull(document.getElementById('kinetics_delayed_mri')?.value),
      non_enhanced_features_mri: convertToTextOrNull(document.getElementById('non_enhanced_features_mri')?.value),
      implant_mri: convertToTextOrNull(document.getElementById('implant_mri')?.value),
      lesion_mri: convertToTextOrNull(document.getElementById('lesion_mri')?.value),
      lesion_location_mri: convertToTextOrNull(document.getElementById('lesion_location_mri')?.value),
      lesion_depth_mri: convertToTextOrNull(document.getElementById('lesion_depth_mri')?.value),
      lesion_size_mri: convertToTextOrNull(document.getElementById('lesion_size_mri')?.value),
      distancefromskin_mri: convertToTextOrNull(document.getElementById('distancefromskin_mri')?.value),
      distancefrompectmaj_mri: convertToTextOrNull(document.getElementById('distancefrompectmaj_mri')?.value),
      mri_birad: convertToTextOrNull(document.getElementById('mri_birad')?.value),
      radiology_workup_mammogram: convertToTextOrNull(document.getElementById('radiology_workup_mammogram')?.value),
      radiology_workup_usg: convertToTextOrNull(document.getElementById('radiology_workup_usg')?.value),
      radiology_workup_cesm: convertToTextOrNull(document.getElementById('radiology_workup_cesm')?.value),
      radiology_workup_petct: convertToTextOrNull(document.getElementById('radiology_workup_petct')?.value),
      radiology_workup_mri: convertToTextOrNull(document.getElementById('radiology_workup_mri')?.value),
      radiology_workup_ctscan: convertToTextOrNull(document.getElementById('radiology_workup_ctscan')?.value),
      radiology_workup_other: convertToTextOrNull(document.getElementById('radiology_workup_other')?.value),
      radiology_workup_comments: convertToTextOrNull(document.getElementById('radiology_workup_comments')?.value),
      comments: convertToTextOrNull(document.getElementById('comments')?.value),
    })
  })
    .then(response => {
      if (response.ok) {
        alert("Radiology details saved successfully!");
        loadRadiology();
      } else {
        alert("Failed to save radiology details.");
      }
    })
    .catch(error => {
      console.error("Error:", error);
    });
}

// Load Radiology info
function loadRadiology() {
  const patient_id = document.getElementById("p_id").innerText;

  fetch(`/radiology/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Radiology record not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("surgery_date").value = data.surgery_date || "";
      document.getElementById("lesion_location").value = data.lesion_location || "";
      document.getElementById("pre_and_post_surgery").value = data.pre_and_post_surgery || "";
      document.getElementById("tomography_y_n").value = data.tomography_y_n || "";
      document.getElementById("modality").value = data.modality || "";
      document.getElementById("mammography").value = data.mammography || "";
      document.getElementById("mammography_date").value = data.mammography_date || "";
      document.getElementById("mammography_place").value = data.mammography_place || "";
      document.getElementById("mammography_indication").value = data.mammography_indication || "";
      document.getElementById("mammography_breast").value = data.mammography_breast || "";
      document.getElementById("mammography_mass_number").value = data.mammography_mass_number || "";
      document.getElementById("mammography_mass_location_1").value = data.mammography_mass_location_1 || "";
      document.getElementById("mammography_mass_location_2").value = data.mammography_mass_location_2 || "";
      document.getElementById("mammography_mass_shape").value = data.mammography_mass_shape || "";
      document.getElementById("mammography_mass_margin").value = data.mammography_mass_margin || "";
      document.getElementById("mammography_mass_nipple_cm").value = data.mammography_mass_nipple_cm || "";
      document.getElementById("mammography_mass_size").value = data.mammography_mass_size || "";
      document.getElementById("mammography_mass_size_unit").value = data.mammography_mass_size_unit || "";
      document.getElementById("mammography_calcification_number").value = data.mammography_calcification_number || "";
      document.getElementById("mammography_calcification_location").value = data.mammography_calcification_location || "";
      document.getElementById("mammography_calcification_type").value = data.mammography_calcification_type || "";
      document.getElementById("mammography_calcification_comments").value = data.mammography_calcification_comments || "";
      document.getElementById("mammography_skin_involvement").value = data.mammography_skin_involvement || "";
      document.getElementById("density_on_mmg").value = data.density_on_mmg || "";
      document.getElementById("mammography_node_description").value = data.mammography_node_description || "";
      document.getElementById("mammography_node_size").value = data.mammography_node_size || "";
      document.getElementById("mammography_node_size_unit").value = data.mammography_node_size_unit || "";
      document.getElementById("mammography_birad").value = data.mammography_birad || "";
      document.getElementById("mammography_impression").value = data.mammography_impression || "";
      document.getElementById("sonography_status").value = data.sonography_status || "";
      document.getElementById("sono_date").value = data.sono_date || "";
      document.getElementById("sono_breast").value = data.sono_breast || "";
      document.getElementById("sono_mass").value = data.sono_mass || "";
      document.getElementById("sono_mass_number").value = data.sono_mass_number || "";
      document.getElementById("sono_mass_location_1").value = data.sono_mass_location_1 || "";
      document.getElementById("sono_mass_location_2").value = data.sono_mass_location_2 || "";
      document.getElementById("sono_mass_clock_1").value = data.sono_mass_clock_1 || "";
      document.getElementById("sono_mass_clock_2").value = data.sono_mass_clock_2 || "";
      document.getElementById("sono_mass_shape").value = data.sono_mass_shape || "";
      document.getElementById("sono_mass_margin").value = data.sono_mass_margin || "";
      document.getElementById("sono_mass_echo").value = data.sono_mass_echo || "";
      document.getElementById("sono_mass_size").value = data.sono_mass_size || "";
      document.getElementById("sono_mass_size_unit").value = data.sono_mass_size_unit || "";
      document.getElementById("sono_calc").value = data.sono_calc || "";
      document.getElementById("sono_calc_type").value = data.sono_calc_type || "";
      document.getElementById("sono_vascularity").value = data.sono_vascularity || "";
      document.getElementById("sono_birad").value = data.sono_birad || "";
      document.getElementById("sono_node_description").value = data.sono_node_description || "";
      document.getElementById("sono_node_size").value = data.sono_node_size || "";
      document.getElementById("sono_node_size_unit").value = data.sono_node_size_unit || "";
      document.getElementById("sono_impression").value = data.sono_impression || "";
      document.getElementById("cem").value = data.cem || "";
      document.getElementById("diagnostic_cem_yes_no").value = data.diagnostic_cem_yes_no || "";
      document.getElementById("post_nast_cem_yes_no").value = data.post_nast_cem_yes_no || "";
      document.getElementById("cem_date").value = data.cem_date || "";
      document.getElementById("cem_place").value = data.cem_place || "";
      document.getElementById("cem_indication").value = data.cem_indication || "";
      document.getElementById("cem_breast").value = data.cem_breast || "";
      document.getElementById("cem_mass_number").value = data.cem_mass_number || "";
      document.getElementById("cem_mass_location_1").value = data.cem_mass_location_1 || "";
      document.getElementById("cem_mass_location_2").value = data.cem_mass_location_2 || "";
      document.getElementById("cem_mass_clock_1").value = data.cem_mass_clock_1 || "";
      document.getElementById("cem_mass_clock_2").value = data.cem_mass_clock_2 || "";
      document.getElementById("cem_mass_shape").value = data.cem_mass_shape || "";
      document.getElementById("cem_mass_margin").value = data.cem_mass_margin || "";
      document.getElementById("cem_mass_nipple_cm").value = data.cem_mass_nipple_cm || "";
      document.getElementById("cem_mass_size").value = data.cem_mass_size || "";
      document.getElementById("cem_mass_size_unit").value = data.cem_mass_size_unit || "";
      document.getElementById("cem_calcification_number").value = data.cem_calcification_number || "";
      document.getElementById("cem_calcification_location").value = data.cem_calcification_location || "";
      document.getElementById("cem_calcification_type").value = data.cem_calcification_type || "";
      document.getElementById("cem_calcification_comments").value = data.cem_calcification_comments || "";
      document.getElementById("cem_skin_involvement").value = data.cem_skin_involvement || "";
      document.getElementById("cem_node_description").value = data.cem_node_description || "";
      document.getElementById("cem_node_size").value = data.cem_node_size || "";
      document.getElementById("cem_node_size_unit").value = data.cem_node_size_unit || "";
      document.getElementById("cem_birad").value = data.cem_birad || "";
      document.getElementById("cem_impression").value = data.cem_impression || "";
      document.getElementById("longest_dimension_pre_nact").value = data.longest_dimension_pre_nact || "";
      document.getElementById("longest_dimension_unit").value = data.longest_dimension_unit || "";
      document.getElementById("radiology_lesion_size_from").value = data.radiology_lesion_size_from || "";
      document.getElementById("ct").value = data.ct || "";
      document.getElementById("nodal_burden").value = data.nodal_burden || "";
      document.getElementById("cn").value = data.cn || "";
      document.getElementById("clinical_stage").value = data.clinical_stage || "";
      document.getElementById("radiological_focality").value = data.radiological_focality || "";
      document.getElementById("pre_op_wire_localisation_yes_no").value = data.pre_op_wire_localisation_yes_no || "";
      document.getElementById("pet_scan_date").value = data.pet_scan_date || "";
      document.getElementById("pet_general_findings").value = data.pet_general_findings || "";
      document.getElementById("pet_impression").value = data.pet_impression || "";
      document.getElementById("pet_recurrence_yes_no").value = data.pet_recurrence_yes_no || "";
      document.getElementById("pet_distant_metastasis").value = data.pet_distant_metastasis || "";
      document.getElementById("pet_breast_nodes_description").value = data.pet_breast_nodes_description || "";
      document.getElementById("mri_status").value = data.mri_status || "";
      document.getElementById("date_mri").value = data.date_mri || "";
      document.getElementById("accession_number_mri").value = data.accession_number_mri || "";
      document.getElementById("mri_breast").value = data.mri_breast || "";
      document.getElementById("fibroglandular_tissue_mri").value = data.fibroglandular_tissue_mri || "";
      document.getElementById("background_paranchymal_enhancement_level_mri").value = data.background_paranchymal_enhancement_level_mri || "";
      document.getElementById("background_paranchymal_enhancement_symmetry_mri").value = data.background_paranchymal_enhancement_symmetry_mri || "";
      document.getElementById("focus_mri").value = data.focus_mri || "";
      document.getElementById("mass_mri").value = data.mass_mri || "";
      document.getElementById("number_mass_mri").value = data.number_mass_mri || "";
      document.getElementById("mass_location_mri").value = data.mass_location_mri || "";
      document.getElementById("mass_shape_mri").value = data.mass_shape_mri || "";
      document.getElementById("mass_margin_mri").value = data.mass_margin_mri || "";
      document.getElementById("mass_internal_enhancement_char_mri").value = data.mass_internal_enhancement_char_mri || "";
      document.getElementById("asso_features_nipple_retraction_mri").value = data.asso_features_nipple_retraction_mri || "";
      document.getElementById("asso_features_nipple_invasion_mri").value = data.asso_features_nipple_invasion_mri || "";
      document.getElementById("asso_features_skin_retraction_mri").value = data.asso_features_skin_retraction_mri || "";
      document.getElementById("asso_features_skin_thickening_mri").value = data.asso_features_skin_thickening_mri || "";
      document.getElementById("asso_features_axillary_adenopathy_mri").value = data.asso_features_axillary_adenopathy_mri || "";
      document.getElementById("asso_features_pectoralismuscle_invasion_mri").value = data.asso_features_pectoralismuscle_invasion_mri || "";
      document.getElementById("asso_features_chestwall_invasion_mri").value = data.asso_features_chestwall_invasion_mri || "";
      document.getElementById("asso_features_architectural_distortion_mri").value = data.asso_features_architectural_distortion_mri || "";
      document.getElementById("asso_features_skin_invasion_mri").value = data.asso_features_skin_invasion_mri || "";
      document.getElementById("fat_lesion_mri").value = data.fat_lesion_mri || "";
      document.getElementById("kinetics_initial_mri").value = data.kinetics_initial_mri || "";
      document.getElementById("kinetics_delayed_mri").value = data.kinetics_delayed_mri || "";
      document.getElementById("non_enhanced_features_mri").value = data.non_enhanced_features_mri || "";
      document.getElementById("implant_mri").value = data.implant_mri || "";
      document.getElementById("lesion_mri").value = data.lesion_mri || "";
      document.getElementById("lesion_location_mri").value = data.lesion_location_mri || "";
      document.getElementById("lesion_depth_mri").value = data.lesion_depth_mri || "";
      document.getElementById("lesion_size_mri").value = data.lesion_size_mri || "";
      document.getElementById("distancefromskin_mri").value = data.distancefromskin_mri || "";
      document.getElementById("distancefrompectmaj_mri").value = data.distancefrompectmaj_mri || "";
      document.getElementById("mri_birad").value = data.mri_birad || "";
      document.getElementById("radiology_workup_mammogram").value = data.radiology_workup_mammogram || "";
      document.getElementById("radiology_workup_usg").value = data.radiology_workup_usg || "";
      document.getElementById("radiology_workup_cesm").value = data.radiology_workup_cesm || "";
      document.getElementById("radiology_workup_petct").value = data.radiology_workup_petct || "";
      document.getElementById("radiology_workup_mri").value = data.radiology_workup_mri || "";
      document.getElementById("radiology_workup_ctscan").value = data.radiology_workup_ctscan || "";
      document.getElementById("radiology_workup_other").value = data.radiology_workup_other || "";
      document.getElementById("radiology_workup_comments").value = data.radiology_workup_comments || "";
      document.getElementById("comments").value = data.comments || "";

    })
    .catch(error => {
      console.error("Error loading radiology data:", error);
    });
}

// function loadsurgery(){
//     const patient_id = document.getElementById("p_id").innerText;
//   fetch(`/casesummary/${patient_id}`)
//     .then(response => {
//       if (!response.ok) {
//         throw new Error("Patient not found");
//       }
//       return response.json();
//     })
//     .then(data => {
//       const setRadioValue = (name, value) => {
//         const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
//         if (radio) radio.checked = true;
//       };
//       const setCheckboxGroup = (name, values) => {
//       const checkboxes = document.querySelectorAll(`input[name="${name}"]`);
//       checkboxes.forEach(cb => {
//       cb.checked = values.includes(cb.value);
//       });
//       };

//       setCheckboxGroup("breast_tumor_classification",data.breast_tumor_classification)
//       setRadioValue("hospital_oncosurgery",data.hospital_oncosurgery)
//       document.getElementById("hospital_oncosurgery_others").value=data.hospital_oncosurgery_others
//       document.getElementById("oncosurgery_date_of_surgery").value=data.oncosurgery_date_of_surgery
//       document.getElementById("oncosurgery_anaesthetist_name").value=data.oncosurgery_anaesthetist_name
//       document.getElementById("oncosurgery_diagnosis").value=data.oncosurgery_diagnosis
//       setRadioValue("oncosurgery_past_breast_surgical_history",data.oncosurgery_past_breast_surgical_history)
//       document.getElementById("oncosurgery_past_breast_surgical_history_details").value=data.oncosurgery_past_breast_surgical_history_details
//       document.getElementById("oncosurgery_surgery_notes").value=data.oncosurgery_surgery_notes
//       setCheckboxGroup("breast_with_tumor_location_of_lesion",data.breast_with_tumor_location_of_lesion)
//       setRadioValue("breast_without_tumor",data.breast_without_tumor)
//       setRadioValue("location_of_lesion_category",data.location_of_lesion_category)
//       setCheckboxGroup("lesion_1_quadrant_location",data.lesion_1_quadrant_location)
//       setCheckboxGroup("lesion_2_quadrant_location",data.lesion_2_quadrant_location)
//       document.getElementById("clock_position_of_lesion_1").value=data.clock_position_of_lesion_1
//       document.getElementById("clock_position_of_lesion_2").value=data.clock_position_of_lesion_2
//       setRadioValue("benign_case_type",data.benign_case_type)
//       document.getElementById("benign_case_type_others").value=data.benign_case_type_others
//       setCheckboxGroup("surgery_type",data.surgery_type)
//       setRadioValue("surgery_classification",data.surgery_classification)
//       setCheckboxGroup("mastectomy_type",data.mastectomy_type)
//       setRadioValue("mastectomy_breast_size",data.mastectomy_breast_size)
//       document.getElementById("wt_of_tumor_tissue_removed_gms").value=data.wt_of_tumor_tissue_removed_gms
//       document.getElementById("vol_of_tissue_specimen_removed_cms_sx").value=data.vol_of_tissue_specimen_removed_cms_sx
//       document.getElementById("vol_of_tumor_removed_cms_sx").value=data.vol_of_tumor_removed_cms_sx
//       setRadioValue("whole_breast_reconstruction_type",data.whole_breast_reconstruction_type)
//       setRadioValue("implant_type",data.implant_type)
//       document.getElementById("type_of_implant_others").value=data.type_of_implant_others
//       setRadioValue("implant_texture",data.implant_texture)
//       document.getElementById("ibr_implant_brand").value=data.ibr_implant_brand
//       setRadioValue("implant_material",data.implant_material)
//       document.getElementById("implant_material_others").value=data.implant_material_others
//       document.getElementById("ibr_volume_size_of_implant").value=data.ibr_volume_size_of_implant
//       setRadioValue("implant_sling_details",data.implant_sling_details)
//       setRadioValue("flap_types",data.flap_types) || "";
//       document.getElementById("flap_type_others").value=data.flap_type_others || "";
//       document.getElementById("fbr_no_of_flaps").value=data.fbr_no_of_flaps || "";
//       document.getElementById("fbr_size_of_flap_cms").value=data.fbr_size_of_flap_cms || "";
//       document.getElementById("fbr_weight_of_flaps_gms").value=data.fbr_weight_of_flaps_gms || "";
//       setRadioValue("flap_vascularity",data.flap_vascularity) || "";
//       document.getElementById("flap_vascularity_others").value=data.flap_vascularity_others || "";
//       setRadioValue("flap_assessment",data.flap_assessment) || "";
//       setCheckboxGroup("type_of_combination_flaps",data.type_of_combination_flaps)  
//       setRadioValue("perforator_flap",data.perforator_flap) 
//       document.getElementById("dual_perforator_flap_others").value=data.dual_perforator_flap_others
//       document.getElementById("multiple_perforator_flap_others").value=data.multiple_perforator_flap_others
//       setRadioValue("type_of_combination",data.type_of_combination) 
//       document.getElementById("no_of_flaps").value=data.no_of_flaps
//       document.getElementById("size_of_flaps_cms").value=data.size_of_flaps_cms
//       document.getElementById("weight_of_flaps_gms").value=data.weight_of_flaps_gms
//       setRadioValue("ifbr_flap_vascularity",data.ifbr_flap_vascularity)  
//       document.getElementById("ifbr_flap_vascularity_others").value=data.ifbr_flap_vascularity_others
//       setRadioValue("ifbr_flap_assessment",data.ifbr_flap_assessment)
//       setRadioValue("ifbr_implant_type",data.ifbr_implant_type)
//       document.getElementById("ifbr_type_of_implant_others").value=data.ifbr_type_of_implant_others
//       setRadioValue("ifbr_implant_texture",data.ifbr_implant_texture)
//       document.getElementById("implant_brand").value=data.implant_brand
//       setRadioValue("ifbr_implant_material",data.ifbr_implant_material)
//       document.getElementById("ifbr_implant_material_others").value=data.ifbr_implant_material_others
//       document.getElementById("volume_size_of_implant").value=data.volume_size_of_implant
//       setRadioValue("ifbr_implant_sling_details",data.ifbr_implant_sling_details)
//       setRadioValue("icg_done", data.icg_done) || "";
//       document.getElementById("perfusion_percentage").value=data.perfusion_percentage || "";
//       setCheckboxGroup("incision_type",data.incision_type) || "";
//       document.getElementById("enter_the_data_if_any_other_incision_is_given").value=data.enter_the_data_if_any_other_incision_is_given || "";
//       setRadioValue("symmetry_surgery", data.symmetry_surgery) || "";
//       document.getElementById("contralateral_symmetrisation_surgery_others").value=data.contralateral_symmetrisation_surgery_others || "";
//       document.getElementById("wt_vol_of_tissue_specimen_removedgms_cc").value=data.wt_vol_of_tissue_specimen_removedgms_cc || "";
//       setRadioValue("technique", data.technique) || "";
//       setCheckboxGroup("skin_incision",data.skin_incision) || "";
//       document.getElementById("skin_incision_others").value=data.skin_incision_others || "";
//       setRadioValue("pedicle_used", data.pedicle_used) || "";
//       setRadioValue("nippleareola_complex", data.nippleareola_complex) || "";
//       setRadioValue("drains_used", data.drains_used) || "";
//       setCheckboxGroup("mastectomy_type",data.mastectomy_type) || "";
//       setRadioValue("breast_size", data.breast_size) || "";
//       document.getElementById("pm_wt_of_tumor_tissue_removed_gms").value=data.pm_wt_of_tumor_tissue_removed_gms || "";
//       document.getElementById("pm_vol_of_tissue_specimen_removed_cms_sx").value=data.pm_vol_of_tissue_specimen_removed_cms_sx || "";
//       document.getElementById("pm_other_details").value=data.pm_other_details || ""
//       setRadioValue("Nodes_palpable",data.Nodes_palpable)
//       setRadioValue("slnb_guided",data.slnb_guided)
//       document.getElementById("sample_sent_for_frozen_biopsy").value=data.sample_sent_for_frozen_biopsy
//       setRadioValue("nodes_fnac",data.nodes_fnac)
//       setRadioValue("nodes_fnac_status",data.nodes_fnac_status)
//       setRadioValue("nodes_excised",data.nodes_excised)
//       document.getElementById("nodes_excised_others").value=data.nodes_excised_others
//       document.getElementById("palpable_nodes_excised").value=data.palpable_nodes_excised
//       document.getElementById("palpable_nodes_positive").value=data.palpable_nodes_positive
//       document.getElementById("number_of_sentinel_nodes_excised").value=data.number_of_sentinel_nodes_excised
//       document.getElementById("number_of_sentinel_nodes_positive").value=data.number_of_sentinel_nodes_positive
//       document.getElementById("number_of_axillary_nodes_excised").value=data.number_of_axillary_nodes_excised
//       document.getElementById("number_of_positive_axillary_nodes").value=data.number_of_positive_axillary_nodes
//       document.getElementById("others_no_of_nodes_excised").value=data.others_no_of_nodes_excised
//       document.getElementById("others_no_of_nodes_positive").value=data.others_no_of_nodes_positive
//       setRadioValue("lymph_levels",data.lymph_levels)
//       setRadioValue("sentinel_label",data.sentinel_label)
//       document.getElementById("sentinel_label_others").value=data.sentinel_label_others
//       setRadioValue("drain_insertion",data.drain_insertion)
//       setRadioValue("specimen_mammo",data.specimen_mammo)
//       setRadioValue("cosmetic_left",data.cosmetic_left)
//       setRadioValue("cosmetic_right",data.cosmetic_right)
//       document.getElementById("hospital_stay_duration_days").value=data.hospital_stay_duration_days
//       setRadioValue("complication",data.complication)
//       document.getElementById("date_complcation").value=data.date_complcation
//       setCheckboxGroup("type_of_complications",data.type_of_complications)
//       setCheckboxGroup("post_surgery_complication_grade",data.post_surgery_complication_grade)
//       setRadioValue("complication_category",data.complication_category)
//       setRadioValue("treatment_type",data.treatment_type)
//       document.getElementById("treatment_for_post_surgery_complication").value=data.treatment_for_post_surgery_complication
//       setRadioValue("re_excision_surgery",data.re_excision_surgery)
//       document.getElementById("comments").value=data.comments

//         })
//     .catch(error => {
//       console.error("Error loading patient data:", error);
//     });
// }

function followup(event) {
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;
  

  fetch(`/followup/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      surgery_date: convertToDateOrNull(document.getElementById('surgery_date')?.value),
      lesion_location: convertToTextOrNull(document.getElementById('lesion_location')?.value),
      location_of_lesion_category: convertToTextOrNull(document.getElementById('location_of_lesion_category')?.value),
      contact_no: convertToTextOrNull(document.getElementById('contact_no')?.value),
      email_id: convertToTextOrNull(document.getElementById('email_id')?.value),
      age: convertToTextOrNull(document.getElementById('age')?.value),
      gender: convertToTextOrNull(document.getElementById('gender')?.value),
      hospital: convertToTextOrNull(document.getElementById('hospital')?.value),
      last_followup_date: convertToDateOrNull(document.getElementById('last_followup_date')?.value),
      last_followup_status: convertToTextOrNull(document.getElementById('last_followup_status')?.value),
      last_followup_comments: convertToTextOrNull(document.getElementById('last_followup_comments')?.value),
      scheduled_appointment_date: convertToDateOrNull(document.getElementById('scheduled_appointment_date')?.value),
      date_of_visit: convertToDateOrNull(document.getElementById('date_of_visit')?.value),
      followup_duration_in_months: convertToTextOrNull(document.getElementById('followup_duration_in_months')?.value),
      followup_duration_in_years: convertToTextOrNull(document.getElementById('followup_duration_in_years')?.value),
      followup_visit_type: convertToTextOrNull(document.getElementById('followup_visit_type')?.value),
      followup_visit_duration: convertToTextOrNull(document.getElementById('followup_visit_duration')?.value),
      followup_visit_other_duration: convertToTextOrNull(document.getElementById('followup_visit_other_duration')?.value),
      diagnosis: convertToTextOrNull(document.getElementById('diagnosis')?.value),
      reason_complaint: convertToTextOrNull(document.getElementById('reason_complaint')?.value),
      clinical_examination_findings: convertToTextOrNull(document.getElementById('clinical_examination_findings')?.value),
      cosmetic_score_lt_breast: convertToTextOrNull(document.getElementById('cosmetic_score_lt_breast')?.value),
      cosmetic_score_rt_breast: convertToTextOrNull(document.getElementById('cosmetic_score_rt_breast')?.value),
      followup_test_type_advised: convertToTextOrNull(document.getElementById('followup_test_type_advised')?.value),
      type_of_radiology_investigation_advised: convertToTextOrNull(document.getElementById('type_of_radiology_investigation_advised')?.value),
      radiology_investigation_date: convertToDateOrNull(document.getElementById('radiology_investigation_date')?.value),
      radiology_investigation_impression: convertToTextOrNull(document.getElementById('radiology_investigation_impression')?.value),
      type_of_other_investigation_advised: convertToTextOrNull(document.getElementById('type_of_other_investigation_advised')?.value),
      other_investigation_date: convertToDateOrNull(document.getElementById('other_investigation_date')?.value),
      other_investigation_impression: convertToTextOrNull(document.getElementById('other_investigation_impression')?.value),
      clinician_s_advice: convertToTextOrNull(document.getElementById("clinician's_advice")?.value),
      recurrence_status: convertToTextOrNull(document.getElementById('recurrence_status')?.value),
      locoregional_recurrence_yes_or_no: convertToTextOrNull(document.getElementById('locoregional_recurrence_yes_or_no')?.value),
      locoregional_recurrence_date: convertToDateOrNull(document.getElementById('locoregional_recurrence_date')?.value),
      locoregional_recurrence_site: convertToTextOrNull(document.getElementById('locoregional_recurrence_site')?.value),
      type_of_test_for_recurrence: convertToTextOrNull(document.getElementById('type_of_test_for_recurrence')?.value),
      test_recurrence_report: convertToTextOrNull(document.getElementById('test_recurrence_report')?.value),
      test_recurrence_diagnosis: convertToTextOrNull(document.getElementById('test_recurrence_diagnosis')?.value),
      recurrence_treatment_details: convertToTextOrNull(document.getElementById('recurrence_treatment_details')?.value),
      distant_recurrence_yes_or_no: convertToTextOrNull(document.getElementById('distant_recurrence_yes_or_no')?.value),
      date_of_distant_recurrence: convertToDateOrNull(document.getElementById('date_of_distant_recurrence')?.value),
      site_distant_recurrence: convertToTextOrNull(document.getElementById('site_distant_recurrence')?.value),
      benign_recurrence: convertToTextOrNull(document.getElementById('benign_recurrence')?.value),
      benign_recurrence_date: convertToDateOrNull(document.getElementById('benign_recurrence_date')?.value),
      follow_up_status: convertToTextOrNull(document.getElementById('follow_up_status')?.value),
      current_status_survivor_or_deceased: convertToTextOrNull(document.getElementById('current_status_survivor_or_deceased')?.value),
      complications: convertToTextOrNull(document.getElementById('complications')?.value),
      type_of_post_surgery_complication: convertToTextOrNull(document.getElementById('type_of_post_surgery_complication')?.value),
      date_of_death: convertToDateOrNull(document.getElementById('date_of_death')?.value),
      next_followup_visit_date: convertToDateOrNull(document.getElementById('next_followup_visit_date')?.value),
      reminder_sms_whatsapp_jehangir_it: convertToTextOrNull(document.getElementById('reminder_sms_whatsapp_jehangir_it')?.value),
      reminder_phonecall: convertToTextOrNull(document.getElementById('reminder_phonecall')?.value),
      reminder_phonecall_by: convertToTextOrNull(document.getElementById('reminder_phonecall_by')?.value),
      next_followup_visit_status: convertToTextOrNull(document.getElementById('next_followup_visit_status')?.value),
      comments: convertToTextOrNull(document.getElementById('comments')?.value),
      case_summ_fup_comments: convertToTextOrNull(document.getElementById('case_summ_fup_comments')?.value),
    })
  })
  .then(response => {
    if (response.ok) {
      alert("Follow-up details saved successfully!");
      loadFollowup();
    } else {
      alert("Failed to save follow-up.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function loadFollowup() {
  const patient_id = document.getElementById("p_id").innerText;

  fetch(`/followup/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Follow-up not found");
      }
      return response.json();
    })
    .then(data => {
    document.getElementById("surgery_date").value = data.surgery_date || "";
    document.getElementById("lesion_location").value = data.lesion_location || "";
    document.getElementById("location_of_lesion_category").value = data.location_of_lesion_category || "";
    document.getElementById("contact_no").value = data.contact_no || "";
    document.getElementById("email_id").value = data.email_id || "";
    document.getElementById("age").value = data.age || "";
    document.getElementById("gender").value = data.gender || "";
    document.getElementById("hospital").value = data.hospital || "";
    document.getElementById("last_followup_date").value = data.last_followup_date || "";
    document.getElementById("last_followup_status").value = data.last_followup_status || "";
    document.getElementById("last_followup_comments").value = data.last_followup_comments || "";
    document.getElementById("scheduled_appointment_date").value = data.scheduled_appointment_date || "";
    document.getElementById("date_of_visit").value = data.date_of_visit || "";
    document.getElementById("followup_duration_in_months").value = data.followup_duration_in_months || "";
    document.getElementById("followup_duration_in_years").value = data.followup_duration_in_years || "";
    document.getElementById("followup_visit_type").value = data.followup_visit_type || "";
    document.getElementById("followup_visit_duration").value = data.followup_visit_duration || "";
    document.getElementById("followup_visit_other_duration").value = data.followup_visit_other_duration || "";
    document.getElementById("diagnosis").value = data.diagnosis || "";
    document.getElementById("reason_complaint").value = data.reason_complaint || "";
    document.getElementById("clinical_examination_findings").value = data.clinical_examination_findings || "";
    document.getElementById("cosmetic_score_lt_breast").value = data.cosmetic_score_lt_breast || "";
    document.getElementById("cosmetic_score_rt_breast").value = data.cosmetic_score_rt_breast || "";
    document.getElementById("followup_test_type_advised").value = data.followup_test_type_advised || "";
    document.getElementById("type_of_radiology_investigation_advised").value = data.type_of_radiology_investigation_advised || "";
    document.getElementById("radiology_investigation_date").value = data.radiology_investigation_date || "";
    document.getElementById("radiology_investigation_impression").value = data.radiology_investigation_impression || "";
    document.getElementById("type_of_other_investigation_advised").value = data.type_of_other_investigation_advised || "";
    document.getElementById("other_investigation_date").value = data.other_investigation_date || "";
    document.getElementById("other_investigation_impression").value = data.other_investigation_impression || "";
    document.getElementById("clinician_s_advice").value = data.clinician_s_advice || "";
    document.getElementById("recurrence_status").value = data.recurrence_status || "";
    document.getElementById("locoregional_recurrence_yes_or_no").value = data.locoregional_recurrence_yes_or_no || "";
    document.getElementById("locoregional_recurrence_date").value = data.locoregional_recurrence_date || "";
    document.getElementById("locoregional_recurrence_site").value = data.locoregional_recurrence_site || "";
    document.getElementById("type_of_test_for_recurrence").value = data.type_of_test_for_recurrence || "";
    document.getElementById("test_recurrence_report").value = data.test_recurrence_report || "";
    document.getElementById("test_recurrence_diagnosis").value = data.test_recurrence_diagnosis || "";
    document.getElementById("recurrence_treatment_details").value = data.recurrence_treatment_details || "";
    document.getElementById("distant_recurrence_yes_or_no").value = data.distant_recurrence_yes_or_no || "";
    document.getElementById("date_of_distant_recurrence").value = data.date_of_distant_recurrence || "";
    document.getElementById("site_distant_recurrence").value = data.site_distant_recurrence || "";
    document.getElementById("benign_recurrence").value = data.benign_recurrence || "";
    document.getElementById("benign_recurrence_date").value = data.benign_recurrence_date || "";
    document.getElementById("follow_up_status").value = data.follow_up_status || "";
    document.getElementById("current_status_survivor_or_deceased").value = data.current_status_survivor_or_deceased || "";
    document.getElementById("complications").value = data.complications || "";
    document.getElementById("type_of_post_surgery_complication").value = data.type_of_post_surgery_complication || "";
    document.getElementById("date_of_death").value = data.date_of_death || "";
    document.getElementById("next_followup_visit_date").value = data.next_followup_visit_date || "";
    document.getElementById("reminder_sms_whatsapp_jehangir_it").value = data.reminder_sms_whatsapp_jehangir_it || "";
    document.getElementById("reminder_phonecall").value = data.reminder_phonecall || "";
    document.getElementById("reminder_phonecall_by").value = data.reminder_phonecall_by || "";
    document.getElementById("next_followup_visit_status").value = data.next_followup_visit_status || "";
    document.getElementById("comments").value = data.comments || "";
    document.getElementById("case_summ_fup_comments").value = data.case_summ_fup_comments || "";
    })
    .catch(error => {
      console.error("Error loading follow-up data:", error);
    });
}


function search_nast(event) {
  event.preventDefault();
  const patient_id = document.getElementById("p_id").innerText;

  fetch(`/nast/${patient_id}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      surgery_date: convertToDateOrNull(document.getElementById('surgery_date')?.value),
      lesion_location: convertToTextOrNull(document.getElementById('lesion_location')?.value),
      hospital: convertToTextOrNull(document.getElementById('hospital')?.value),
      age: convertToTextOrNull(document.getElementById('age')?.value),
      gender: convertToTextOrNull(document.getElementById('gender')?.value),
      diagnosis: convertToTextOrNull(document.getElementById('diagnosis')?.value),
      NAST_Yes_No: convertToTextOrNull(document.getElementById('NAST_Yes_No')?.value),
      Type_of_NAST: convertToTextOrNull(document.getElementById('Type_of_NAST')?.value),
      NACT_Status: convertToTextOrNull(document.getElementById('NACT_Status')?.value),
      NACT_Place: convertToTextOrNull(document.getElementById('NACT_Place')?.value),
      NACT_Detail: convertToTextOrNull(document.getElementById('NACT_Detail')?.value),
      NACT_Plan: convertToTextOrNull(document.getElementById('NACT_Plan')?.value),
      NACT_NAHT_Start_Date: convertToDateOrNull(document.getElementById('NACT_NAHT_Start_Date')?.value),
      NACT_Patient_Weight: convertToTextOrNull(document.getElementById('NACT_Patient_Weight')?.value),
      NACT_Drugs_Adminstered: convertToTextOrNull(document.getElementById('NACT_Drugs_Adminstered')?.value),
      NACT_Number_Cycles: convertToTextOrNull(document.getElementById('NACT_Number_Cycles')?.value),
      NACT_Cycle_Weekly_Frequency: convertToTextOrNull(document.getElementById('NACT_Cycle_Weekly_Frequency')?.value),
      NACT_Drug_Total_Dose: convertToTextOrNull(document.getElementById('NACT_Drug_Total_Dose')?.value),
      NACT_Drug_Unit: convertToTextOrNull(document.getElementById('NACT_Drug_Unit')?.value),
      Toxicity_Type: convertToTextOrNull(document.getElementById('Toxicity_Type')?.value),
      Toxicity_Grade: convertToTextOrNull(document.getElementById('Toxicity_Grade')?.value),
      Toxicity_Treatment: convertToTextOrNull(document.getElementById('Toxicity_Treatment')?.value),
      Toxicity_Response: convertToTextOrNull(document.getElementById('Toxicity_Response')?.value),
      Toxicity_At_Cycle: convertToTextOrNull(document.getElementById('Toxicity_At_Cycle')?.value),
      NACT_Change_Due_To_Toxicity: convertToTextOrNull(document.getElementById('NACT_Change_Due_To_Toxicity')?.value),
      Post_NACT_PreOP_Imaging_Done: convertToTextOrNull(document.getElementById('Post_NACT-PreOP_Imaging_Done')?.value),
      post_nat_size: convertToTextOrNull(document.getElementById('post_nat_size')?.value),
      post_nat_size_unit: convertToTextOrNull(document.getElementById('post_nat_size_unit')?.value),
      longest_dimesnion_post_nast: convertToTextOrNull(document.getElementById('longest_dimesnion_post_nast')?.value),
      post_nat_size_measured_by: convertToTextOrNull(document.getElementById('post_nat_size_measured_by')?.value),
      NACT_Imaging_Date: convertToDateOrNull(document.getElementById('NACT_Imaging_Date')?.value),
      NACT_Tumor_Response_Check_Method: convertToTextOrNull(document.getElementById('NACT_Tumor_Response_Check_Method')?.value),
      NACT_Clinical_Tumor_Response_NACT: convertToTextOrNull(document.getElementById('NACT_Clinical_Tumor_Response_NACT')?.value),
      NACT_Clinical_Tumor_Size: convertToTextOrNull(document.getElementById('NACT_Clinical_Tumor_Size')?.value),
      NACT_Clinical_Tumor_Size_Unit: convertToTextOrNull(document.getElementById('NACT_Clinical_Tumor_Size_Unit')?.value),
      NACT_Clinical_Response_Impression: convertToTextOrNull(document.getElementById('NACT_Clinical_Response_Impression')?.value),
      NACT_Clinical_Response_Node: convertToTextOrNull(document.getElementById('NACT_Clinical_Response_Node')?.value),
      NACT_Clinical_Date_Tumor_Size_Checked: convertToDateOrNull(document.getElementById('NACT_Clinical_Date_Tumor_Size_Checked')?.value),
      mid_nast_workup_y_n: convertToTextOrNull(document.getElementById('mid_nast_workup_y_n')?.value),
      mid_nast_modality: convertToTextOrNull(document.getElementById('mid_nast_modality')?.value),
      mid_nast_mammogram_date: convertToDateOrNull(document.getElementById('mid_nast_mammogram_date')?.value),
      mid_nast_mammogram_focality: convertToTextOrNull(document.getElementById('mid_nast_mammogram_focality')?.value),
      mid_nast_mammogram_size: convertToTextOrNull(document.getElementById('mid_nast_mammogram_size')?.value),
      mid_nast_mammogram_nodes: convertToTextOrNull(document.getElementById('mid_nast_mammogram_nodes')?.value),
      mid_nast_mammogram_contralateral_side_findings: convertToTextOrNull(document.getElementById('mid_nast_mammogram_contralateral_side_findings')?.value),
      mid_nast_mammogram_clipping: convertToTextOrNull(document.getElementById('mid_nast_mammogram_clipping')?.value),
      mid_nast_mammogram_quadrant_location: convertToTextOrNull(document.getElementById('mid_nast_mammogram_quadrant_location')?.value),
      mid_nast_mammogram_clock_position: convertToTextOrNull(document.getElementById('mid_nast_mammogram_clock_position')?.value),
      mid_nast_cesm_date: convertToDateOrNull(document.getElementById('mid_nast_cesm_date')?.value),
      mid_nast_cesm_focality: convertToTextOrNull(document.getElementById('mid_nast_cesm_focality')?.value),
      mid_nast_cesm_size: convertToTextOrNull(document.getElementById('mid_nast_cesm_size')?.value),
      mid_nast_cesm_nodes: convertToTextOrNull(document.getElementById('mid_nast_cesm_nodes')?.value),
      mid_nast_cesm_contralateral_side_findings: convertToTextOrNull(document.getElementById('mid_nast_cesm_contralateral_side_findings')?.value),
      mid_nast_cesm_clipping: convertToTextOrNull(document.getElementById('mid_nast_cesm_clipping')?.value),
      mid_nast_cesm_quadrant_location: convertToTextOrNull(document.getElementById('mid_nast_cesm_quadrant_location')?.value),
      mid_nast_cesm_clock_position: convertToTextOrNull(document.getElementById('mid_nast_cesm_clock_position')?.value),
      mid_nast_usg_date: convertToDateOrNull(document.getElementById('mid_nast_usg_date')?.value),
      mid_nast_usg_focality: convertToTextOrNull(document.getElementById('mid_nast_usg_focality')?.value),
      mid_nast_usg_size: convertToTextOrNull(document.getElementById('mid_nast_usg_size')?.value),
      mid_nast_usg_nodes: convertToTextOrNull(document.getElementById('mid_nast_usg_nodes')?.value),
      mid_nast_usg_contralateral_side_findings: convertToTextOrNull(document.getElementById('mid_nast_usg_contralateral_side_findings')?.value),
      mid_nast_usg_clipping: convertToTextOrNull(document.getElementById('mid_nast_usg_clipping')?.value),
      mid_nast_usg_quadrant_location: convertToTextOrNull(document.getElementById('mid_nast_usg_quadrant_location')?.value),
      mid_nast_usg_clock_position: convertToTextOrNull(document.getElementById('mid_nast_usg_clock_position')?.value),
      mid_nast_extent_of_irregularity: convertToTextOrNull(document.getElementById('mid_nast_extent_of_irregularity')?.value),
      mid_nast_dcis: convertToTextOrNull(document.getElementById('mid_nast_dcis')?.value),
      mid_nast_dcis_extent: convertToTextOrNull(document.getElementById('mid_nast_dcis_extent')?.value),
      mid_nast_workup_comments: convertToTextOrNull(document.getElementById('mid_nast_workup_comments')?.value),
      NACT_Clinical_Completion_Status: convertToTextOrNull(document.getElementById('NACT_Clinical_Completion_Status')?.value),
      NACT_NAHT_Clinical_End_Date: convertToDateOrNull(document.getElementById('NACT_NAHT_Clinical_End_Date')?.value),
      post_nast_workup_y_n: convertToTextOrNull(document.getElementById('post_nast_workup_y_n')?.value),
      post_nast_modality: convertToTextOrNull(document.getElementById('post_nast_modality')?.value),
      post_nast_mammogram_date: convertToDateOrNull(document.getElementById('post_nast_mammogram_date')?.value),
      post_nast_mammogram_focality: convertToTextOrNull(document.getElementById('post_nast_mammogram_focality')?.value),
      post_nast_mammogram_size: convertToTextOrNull(document.getElementById('post_nast_mammogram_size')?.value),
      post_nast_mammogram_nodes: convertToTextOrNull(document.getElementById('post_nast_mammogram_nodes')?.value),
      post_nast_mammogram_contralateral_side_findings: convertToTextOrNull(document.getElementById('post_nast_mammogram_contralateral_side_findings')?.value),
      post_nast_mammogram_clipping: convertToTextOrNull(document.getElementById('post_nast_mammogram_clipping')?.value),
      post_nast_mammogram_quadrant_location: convertToTextOrNull(document.getElementById('post_nast_mammogram_quadrant_location')?.value),
      post_nast_mammogram_clock_position: convertToTextOrNull(document.getElementById('post_nast_mammogram_clock_position')?.value),
      post_nast_cesm_date: convertToDateOrNull(document.getElementById('post_nast_cesm_date')?.value),
      post_nast_cesm_focality: convertToTextOrNull(document.getElementById('post_nast_cesm_focality')?.value),
      post_nast_cesm_size: convertToTextOrNull(document.getElementById('post_nast_cesm_size')?.value),
      post_nast_cesm_nodes: convertToTextOrNull(document.getElementById('post_nast_cesm_nodes')?.value),
      post_nast_cesm_contralateral_side_findings: convertToTextOrNull(document.getElementById('post_nast_cesm_contralateral_side_findings')?.value),
      post_nast_cesm_clipping: convertToTextOrNull(document.getElementById('post_nast_cesm_clipping')?.value),
      post_nast_cesm_quadrant_location: convertToTextOrNull(document.getElementById('post_nast_cesm_quadrant_location')?.value),
      post_nast_cesm_clock_position: convertToTextOrNull(document.getElementById('post_nast_cesm_clock_position')?.value),
      post_nast_usg_date: convertToDateOrNull(document.getElementById('post_nast_usg_date')?.value),
      post_nast_usg_focality: convertToTextOrNull(document.getElementById('post_nast_usg_focality')?.value),
      post_nast_usg_size: convertToTextOrNull(document.getElementById('post_nast_usg_size')?.value),
      post_nast_usg_nodes: convertToTextOrNull(document.getElementById('post_nast_usg_nodes')?.value),
      post_nast_usg_contralateral_side_findings: convertToTextOrNull(document.getElementById('post_nast_usg_contralateral_side_findings')?.value),
      post_nast_usg_clipping: convertToTextOrNull(document.getElementById('post_nast_usg_clipping')?.value),
      post_nast_usg_quadrant_location: convertToTextOrNull(document.getElementById('post_nast_usg_quadrant_location')?.value),
      post_nast_usg_clock_position: convertToTextOrNull(document.getElementById('post_nast_usg_clock_position')?.value),
      post_nast_extent_of_irregularity: convertToTextOrNull(document.getElementById('post_nast_extent_of_irregularity')?.value),
      post_nast_dcis: convertToTextOrNull(document.getElementById('post_nast_dcis')?.value),
      post_nast_dcis_extent: convertToTextOrNull(document.getElementById('post_nast_dcis_extent')?.value),
      post_nast_workup_comments: convertToTextOrNull(document.getElementById('post_nast_workup_comments')?.value),
      NACT_Trastuzumab_Status: convertToTextOrNull(document.getElementById('NACT_Trastuzumab_Status')?.value),
      NACT_Trastuzumab_Regime: convertToTextOrNull(document.getElementById('NACT_Trastuzumab_Regime')?.value),
      NACT_Trastuzumab_Courses_Taken: convertToTextOrNull(document.getElementById('NACT_Trastuzumab_Courses_Taken')?.value),
      NAHT_Status: convertToTextOrNull(document.getElementById('NAHT_Status')?.value),
      NAHT_Type: convertToTextOrNull(document.getElementById('NAHT_Type')?.value),
      NAHT_Duration: convertToTextOrNull(document.getElementById('NAHT_Duration')?.value),
      NAHT_Side_Effects: convertToTextOrNull(document.getElementById('NAHT_Side_Effects')?.value),
      Clip_Number: convertToTextOrNull(document.getElementById('Clip_Number')?.value),
      Clip_Date: convertToDateOrNull(document.getElementById('Clip_Date')?.value),
      Clip_Insertion_After_Cycle: convertToTextOrNull(document.getElementById('Clip_Insertion_After_Cycle')?.value),
      Ovarian_Oophorectomy: convertToTextOrNull(document.getElementById('Ovarian_Oophorectomy')?.value),
      Ovarian_Ablation: convertToTextOrNull(document.getElementById('Ovarian_Ablation')?.value),
      Comments: convertToTextOrNull(document.getElementById('Comments')?.value),
      Updated_By: convertToTextOrNull(document.getElementById('Updated_By')?.value),
      Last_Updated_By: convertToTextOrNull(document.getElementById('Last_Updated_By')?.value),
      effect_nat_clean_calculated_field: convertToTextOrNull(document.getElementById('effect_nat_clean_calculated_field')?.value),
      case_summ_nast_comments: convertToTextOrNull(document.getElementById('case_summ_nast_comments')?.value),

    })
  })
  .then(response => {
    if (response.ok) {
      alert("NAST details saved successfully!");
      loadnastinfo();
    } else {
      alert("Failed to save NAST details.");
    }
  })
  .catch(error => {
    console.error("Error:", error);
  });
}

function loadnastinfo() {
  const patient_id = document.getElementById("p_id").innerText;
  fetch(`/nast/${patient_id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Patient NAST details not found");
      }
      return response.json();
    })
    .then(data=> {
      document.getElementById("surgery_date").value = data.surgery_date || "";
      document.getElementById("lesion_location").value = data.lesion_location || "";
      document.getElementById("hospital").value = data.hospital || "";
      document.getElementById("age").value = data.age || "";
      document.getElementById("gender").value = data.gender || "";
      document.getElementById("diagnosis").value = data.diagnosis || "";
      document.getElementById("NAST_Yes_No").value = data.NAST_Yes_No || "";
      document.getElementById("Type_of_NAST").value = data.Type_of_NAST || "";
      document.getElementById("NACT_Status").value = data.NACT_Status || "";
      document.getElementById("NACT_Place").value = data.NACT_Place || "";
      document.getElementById("NACT_Detail").value = data.NACT_Detail || "";
      document.getElementById("NACT_Plan").value = data.NACT_Plan || "";
      document.getElementById("NACT_NAHT_Start_Date").value = data.NACT_NAHT_Start_Date || "";
      document.getElementById("NACT_Patient_Weight").value = data.NACT_Patient_Weight || "";
      document.getElementById("NACT_Drugs_Adminstered").value = data.NACT_Drugs_Adminstered || "";
      document.getElementById("NACT_Number_Cycles").value = data.NACT_Number_Cycles || "";
      document.getElementById("NACT_Cycle_Weekly_Frequency").value = data.NACT_Cycle_Weekly_Frequency || "";
      document.getElementById("NACT_Drug_Total_Dose").value = data.NACT_Drug_Total_Dose || "";
      document.getElementById("NACT_Drug_Unit").value = data.NACT_Drug_Unit || "";
      document.getElementById("Toxicity_Type").value = data.Toxicity_Type || "";
      document.getElementById("Toxicity_Grade").value = data.Toxicity_Grade || "";
      document.getElementById("Toxicity_Treatment").value = data.Toxicity_Treatment || "";
      document.getElementById("Toxicity_Response").value = data.Toxicity_Response || "";
      document.getElementById("Toxicity_At_Cycle").value = data.Toxicity_At_Cycle || "";
      document.getElementById("NACT_Change_Due_To_Toxicity").value = data.NACT_Change_Due_To_Toxicity || "";
      document.getElementById("Post_NACT-PreOP_Imaging_Done").value = data["Post_NACT-PreOP_Imaging_Done"] || "";
      document.getElementById("post_nat_size").value = data.post_nat_size || "";
      document.getElementById("post_nat_size_unit").value = data.post_nat_size_unit || "";
      document.getElementById("longest_dimesnion_post_nast").value = data.longest_dimesnion_post_nast || "";
      document.getElementById("post_nat_size_measured_by").value = data.post_nat_size_measured_by || "";
      document.getElementById("NACT_Imaging_Date").value = data.NACT_Imaging_Date || "";
      document.getElementById("NACT_Tumor_Response_Check_Method").value = data.NACT_Tumor_Response_Check_Method || "";
      document.getElementById("NACT_Clinical_Tumor_Response_NACT").value = data.NACT_Clinical_Tumor_Response_NACT || "";
      document.getElementById("NACT_Clinical_Tumor_Size").value = data.NACT_Clinical_Tumor_Size || "";
      document.getElementById("NACT_Clinical_Tumor_Size_Unit").value = data.NACT_Clinical_Tumor_Size_Unit || "";
      document.getElementById("NACT_Clinical_Response_Impression").value = data.NACT_Clinical_Response_Impression || "";
      document.getElementById("NACT_Clinical_Response_Node").value = data.NACT_Clinical_Response_Node || "";
      document.getElementById("NACT_Clinical_Date_Tumor_Size_Checked").value = data.NACT_Clinical_Date_Tumor_Size_Checked || "";
      document.getElementById("mid_nast_workup_y_n").value = data.mid_nast_workup_y_n || "";
      document.getElementById("mid_nast_modality").value = data.mid_nast_modality || "";
      document.getElementById("mid_nast_mammogram_date").value = data.mid_nast_mammogram_date || "";
      document.getElementById("mid_nast_mammogram_focality").value = data.mid_nast_mammogram_focality || "";
      document.getElementById("mid_nast_mammogram_size").value = data.mid_nast_mammogram_size || "";
      document.getElementById("mid_nast_mammogram_nodes").value = data.mid_nast_mammogram_nodes || "";
      document.getElementById("mid_nast_mammogram_contralateral_side_findings").value = data.mid_nast_mammogram_contralateral_side_findings || "";
      document.getElementById("mid_nast_mammogram_clipping").value = data.mid_nast_mammogram_clipping || "";
      document.getElementById("mid_nast_mammogram_quadrant_location").value = data.mid_nast_mammogram_quadrant_location || "";
      document.getElementById("mid_nast_mammogram_clock_position").value = data.mid_nast_mammogram_clock_position || "";
      document.getElementById("mid_nast_cesm_date").value = data.mid_nast_cesm_date || "";
      document.getElementById("mid_nast_cesm_focality").value = data.mid_nast_cesm_focality || "";
      document.getElementById("mid_nast_cesm_size").value = data.mid_nast_cesm_size || "";
      document.getElementById("mid_nast_cesm_nodes").value = data.mid_nast_cesm_nodes || "";
      document.getElementById("mid_nast_cesm_contralateral_side_findings").value = data.mid_nast_cesm_contralateral_side_findings || "";
      document.getElementById("mid_nast_cesm_clipping").value = data.mid_nast_cesm_clipping || "";
      document.getElementById("mid_nast_cesm_quadrant_location").value = data.mid_nast_cesm_quadrant_location || "";
      document.getElementById("mid_nast_cesm_clock_position").value = data.mid_nast_cesm_clock_position || "";
      document.getElementById("mid_nast_usg_date").value = data.mid_nast_usg_date || "";
      document.getElementById("mid_nast_usg_focality").value = data.mid_nast_usg_focality || "";
      document.getElementById("mid_nast_usg_size").value = data.mid_nast_usg_size || "";
      document.getElementById("mid_nast_usg_nodes").value = data.mid_nast_usg_nodes || "";
      document.getElementById("mid_nast_usg_contralateral_side_findings").value = data.mid_nast_usg_contralateral_side_findings || "";
      document.getElementById("mid_nast_usg_clipping").value = data.mid_nast_usg_clipping || "";
      document.getElementById("mid_nast_usg_quadrant_location").value = data.mid_nast_usg_quadrant_location || "";
      document.getElementById("mid_nast_usg_clock_position").value = data.mid_nast_usg_clock_position || "";
      document.getElementById("mid_nast_extent_of_irregularity").value = data.mid_nast_extent_of_irregularity || "";
      document.getElementById("mid_nast_dcis").value = data.mid_nast_dcis || "";
      document.getElementById("mid_nast_dcis_extent").value = data.mid_nast_dcis_extent || "";
      document.getElementById("mid_nast_workup_comments").value = data.mid_nast_workup_comments || "";
      document.getElementById("NACT_Clinical_Completion_Status").value = data.NACT_Clinical_Completion_Status || "";
      document.getElementById("NACT_NAHT_Clinical_End_Date").value = data.NACT_NAHT_Clinical_End_Date || "";
      document.getElementById("post_nast_workup_y_n").value = data.post_nast_workup_y_n || "";
      document.getElementById("post_nast_modality").value = data.post_nast_modality || "";
      document.getElementById("post_nast_mammogram_date").value = data.post_nast_mammogram_date || "";
      document.getElementById("post_nast_mammogram_focality").value = data.post_nast_mammogram_focality || "";
      document.getElementById("post_nast_mammogram_size").value = data.post_nast_mammogram_size || "";
      document.getElementById("post_nast_mammogram_nodes").value = data.post_nast_mammogram_nodes || "";
      document.getElementById("post_nast_mammogram_contralateral_side_findings").value = data.post_nast_mammogram_contralateral_side_findings || "";
      document.getElementById("post_nast_mammogram_clipping").value = data.post_nast_mammogram_clipping || "";
      document.getElementById("post_nast_mammogram_quadrant_location").value = data.post_nast_mammogram_quadrant_location || "";
      document.getElementById("post_nast_mammogram_clock_position").value = data.post_nast_mammogram_clock_position || "";
      document.getElementById("post_nast_cesm_date").value = data.post_nast_cesm_date || "";
      document.getElementById("post_nast_cesm_focality").value = data.post_nast_cesm_focality || "";
      document.getElementById("post_nast_cesm_size").value = data.post_nast_cesm_size || "";
      document.getElementById("post_nast_cesm_nodes").value = data.post_nast_cesm_nodes || "";
      document.getElementById("post_nast_cesm_contralateral_side_findings").value = data.post_nast_cesm_contralateral_side_findings || "";
      document.getElementById("post_nast_cesm_clipping").value = data.post_nast_cesm_clipping || "";
      document.getElementById("post_nast_cesm_quadrant_location").value = data.post_nast_cesm_quadrant_location || "";
      document.getElementById("post_nast_cesm_clock_position").value = data.post_nast_cesm_clock_position || "";
      document.getElementById("post_nast_usg_date").value = data.post_nast_usg_date || "";
      document.getElementById("post_nast_usg_focality").value = data.post_nast_usg_focality || "";
      document.getElementById("post_nast_usg_size").value = data.post_nast_usg_size || "";
      document.getElementById("post_nast_usg_nodes").value = data.post_nast_usg_nodes || "";
      document.getElementById("post_nast_usg_contralateral_side_findings").value = data.post_nast_usg_contralateral_side_findings || "";
      document.getElementById("post_nast_usg_clipping").value = data.post_nast_usg_clipping || "";
      document.getElementById("post_nast_usg_quadrant_location").value = data.post_nast_usg_quadrant_location || "";
      document.getElementById("post_nast_usg_clock_position").value = data.post_nast_usg_clock_position || "";
      document.getElementById("post_nast_extent_of_irregularity").value = data.post_nast_extent_of_irregularity || "";
      document.getElementById("post_nast_dcis").value = data.post_nast_dcis || "";
      document.getElementById("post_nast_dcis_extent").value = data.post_nast_dcis_extent || "";
      document.getElementById("post_nast_workup_comments").value = data.post_nast_workup_comments || "";
      document.getElementById("NACT_Trastuzumab_Status").value = data.NACT_Trastuzumab_Status || "";
      document.getElementById("NACT_Trastuzumab_Regime").value = data.NACT_Trastuzumab_Regime || "";
      document.getElementById("NACT_Trastuzumab_Courses_Taken").value = data.NACT_Trastuzumab_Courses_Taken || "";
      document.getElementById("NAHT_Status").value = data.NAHT_Status || "";
      document.getElementById("NAHT_Type").value = data.NAHT_Type || "";
      document.getElementById("NAHT_Duration").value = data.NAHT_Duration || "";
      document.getElementById("NAHT_Side_Effects").value = data.NAHT_Side_Effects || "";
      document.getElementById("Clip_Number").value = data.Clip_Number || "";
      document.getElementById("Clip_Date").value = data.Clip_Date || "";
      document.getElementById("Clip_Insertion_After_Cycle").value = data.Clip_Insertion_After_Cycle || "";
      document.getElementById("Ovarian_Oophorectomy").value = data.Ovarian_Oophorectomy || "";
      document.getElementById("Ovarian_Ablation").value = data.Ovarian_Ablation || "";
      document.getElementById("Comments").value = data.Comments || "";
      document.getElementById("Updated_By").value = data.Updated_By || "";
      document.getElementById("Last_Updated_By").value = data.Last_Updated_By || "";
      document.getElementById("effect_nat_clean_calculated_field").value = data.effect_nat_clean_calculated_field || "";
      document.getElementById("case_summ_nast_comments").value = data.case_summ_nast_comments || "";

      
    })
    .catch(error => {
      console.error("Error loading NAST data:", error);
    });
}
