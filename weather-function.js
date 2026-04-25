const axios = require('axios');

exports.handler = async (event) => {
    
    const city = event.queryStringParameters?.city || 'London';
    
    
    const apiKey = process.env.WEATHER_API_KEY;
    
    try {
        
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        
        // Return the weather data
        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*', // For CORS
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                city: response.data.name,
                weather: response.data.weather[0].description,
                temperature: response.data.main.temp,
                humidity: response.data.main.humidity,
                windSpeed: response.data.wind.speed
            })
        };
    } catch (error) {
        
        return {
            statusCode: error.response?.status || 500,
            headers: {
                'Access-Control-Allow-Origin': '*', // For CORS
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                error: error.message
            })
        };
    }
};