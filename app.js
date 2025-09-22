browser.runtime.onMessage.addListener((message) => 
{
    if (message.action === "processSelection") {
        const number = parseFloat(message.selection.replace(/[^0-9.]/g, ''));
        console.log("Extracted number:", number);
        fetch('https://v6.exchangerate-api.com/v6/fdf4294fc296f7d124d55537/latest/USD')
            .then(response => response.json())
            .then(data => {
                const rate = data.conversion_rates.TRY;
                console.log("USD to TRY rate:", rate);
                const convertedAmount = number * rate;
                console.log("Converted amount (TRY):", convertedAmount);
                browser.notifications.create({
      type: "basic",
                    iconUrl: browser.runtime.getURL("icons/currency-48.png"),
                    title: "Currency Converter",
                    message: `Converted amount (TRY): ${convertedAmount.toFixed(2)}`
                });
            })
            .catch(error => {
                console.error("Error fetching exchange rate:", error);
            });

    }
});

