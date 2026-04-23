const API_KEY = "BV0WRUE5FDAVASC1";

export const fetchStockData = async (symbol = "IBM") => {
  try {
    const res = await fetch(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`
    );
    const data = await res.json();

    const timeSeries = data["Time Series (Daily)"];

    if (!timeSeries) return [];

    // Convert API data → chart format
    return Object.keys(timeSeries)
      .slice(0, 30) // last 30 days
      .map((date) => ({
        date,
        price: parseFloat(timeSeries[date]["4. close"]),
      }))
      .reverse();

  } catch (error) {
    console.error("API Error:", error);
    return [];
  }
};