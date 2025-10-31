import { useEffect, useState } from "react";

function App() {
	const [city, setCity] = useState("");
	const [weather, setWeather] = useState(null);
	const [error, setError] = useState("");

	const bgWeather = getWeatherBackground(weather?.weather[0].main);

	function getDate() {
		const date = new Date();

		const options = {
			weekday: "long",
			day: "numeric",
			month: "long",
			year: "numeric",
		};

		const formattedDate = date.toLocaleDateString("en-US", options);

		return formattedDate;
	}

	getDate();

	function getWeatherBackground(condition = "") {
		if (!condition) return "from-gray-500 to-gray-700";

		const main = condition.toLowerCase();

		const map = {
			rain: "from-slate-700 to-sky-900",
			cloud: "from-gray-500 to-gray-700",
			clear: "from-blue-400 to-sky-600",
			snow: "from-blue-200 to-slate-400",
			thunder: "from-gray-800 to-gray-900",
			mist: "from-slate-400 to-slate-600",
			fog: "from-slate-400 to-slate-600",
		};

		for (const key in map) {
			if (main.includes(key)) {
				return map[key];
			}
		}
		return "from-gray-500 to-gray-700";
	}

	async function getWeather(e) {
		e.preventDefault();
		setError("");
		setWeather(null);

		const apiKey = import.meta.env.VITE_API_KEY;
		const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

		try {
			const response = await fetch(apiUrl);
			if (!response.ok) throw new Error("City not found.");
			const data = await response.json();
			setWeather(data);
		} catch (err) {
			setError(err.message);
		}
	}

	useEffect(() => {
		const savedWeather = JSON.parse(localStorage.getItem("weather"));
		if (savedWeather) setWeather(savedWeather);
	}, []);

	useEffect(() => {
		if (weather) localStorage.setItem("weather", JSON.stringify(weather));
	}, [weather]);

	useEffect(() => {
		console.log("data weather: ", weather);
	}, [weather]);

	return (
		<main
			className={`flex flex-col items-center justify-center min-h-screen text-white bg-linear-to-b ${bgWeather} transition-colors duration-700`}
		>
			<h1 className="mb-6 text-3xl font-bold">Weather App</h1>
			<form className="flex gap-2 mb-6" onSubmit={getWeather}>
				<input
					type="text"
					value={city}
					onChange={(e) => setCity(e.target.value)}
					placeholder="Enter city..."
					className="px-4 py-2 text-black bg-white rounded focus:outline-none"
				/>
				<button
					type="submit"
					className="px-4 py-2 font-semibold text-black bg-yellow-400 rounded cursor-pointer hover:bg-yellow-500"
				>
					Find
				</button>
			</form>

			{error && <p className="font-medium text-red-200">{error}</p>}

			{weather && (
				<div className="p-6 text-center rounded-lg shadow-md bg-white/10 backdrop-blur-md max-w-[400px] w-full">
					<p>{getDate()}</p>
					<h2 className="text-2xl font-semibold">{weather.name}</h2>
					{/* 🔹 ikon cuaca */}
					<img
						src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
						alt={weather.weather[0].description}
						className="w-24 h-24 mx-auto"
					/>

					<p className="text-lg capitalize">
						{weather.weather[0].description}
					</p>

					{/* 🔹 suhu utama */}
					<p className="mt-2 text-5xl font-bold">
						{Math.round(weather.main.temp)}°C
					</p>

					{/* 🔹 feels like */}
					<p className="text-sm italic text-gray-200">
						Feels like {Math.round(weather.main.feels_like)}°C
					</p>

					{/* 🔹 kelembapan & kecepatan angin */}
					<div className="flex justify-center gap-6 mt-4 text-sm">
						<p>
							<i className="fa-solid fa-droplet"></i>{" "}
							{weather.main.humidity}%
						</p>
						<p>
							<i className="fa-solid fa-wind"></i>{" "}
							{weather.wind.speed} m/s
						</p>
						<p>
							<i className="fa-solid fa-gauge-high"></i>{" "}
							{weather.main.pressure} hPa
						</p>
					</div>
				</div>
			)}
		</main>
	);
}

export default App;
