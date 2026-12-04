document.getElementById("getWeatherBtn").addEventListener("click", async () => {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("من فضلك اكتب اسم المدينة!");
    return;
  }

  const weatherDiv = document.getElementById("weatherResult");
  weatherDiv.style.display = "block";
  weatherDiv.innerHTML = `<p>⏳ جاري جلب بيانات الطقس...</p>`;

  try {
    const res = await fetch(`http://localhost:5000/weather/${city}`);
    const data = await res.json();

    if (data.error) {
      weatherDiv.innerHTML = `<p>❌ ${data.error}</p>`;
      return;
    }

    weatherDiv.innerHTML = `
      <h3>🌍 ${data.name}</h3>
      <p>🌡️ درجة الحرارة: ${data.main.temp} °C</p>
      <p>💧 الرطوبة: ${data.main.humidity}%</p>
      <p>🌤️ الحالة: ${data.weather[0].description}</p>
    `;
  } catch (err) {
    weatherDiv.innerHTML = `<p>❌ حدث خطأ في الاتصال بالسيرفر</p>`;
  }
});
