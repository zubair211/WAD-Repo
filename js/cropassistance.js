/* Handles the crop assistance form on the Crop Assistant page. */
const cropForm = document.getElementById('cropForm');

if (cropForm) {
  cropForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const crop = document.getElementById('cropType').value;
    const symptoms = document.getElementById('symptoms').value.trim();
    const guidance = document.getElementById('guidance');

    if (!crop) {
      alert('Please select a crop first.');
      return;
    }

    const symptomText = symptoms
      ? `Symptoms reported: ${symptoms}. `
      : '';

    guidance.textContent =
      `Selected crop: ${crop}. ${symptomText}` +
      'General advice: inspect affected plants, compare symptoms across ' +
      'the field, avoid unnecessary pesticide use and contact your local ' +
      'agriculture extension office for a confirmed recommendation.';
  });
}
