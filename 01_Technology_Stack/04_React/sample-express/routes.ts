
import fetch from "node-fetch";

const routeHello = (): string => "Hello World!";

const routeAPINames = async (): Promise<string> => {
    const url = "https://www.usemodernfullstack.dev/api/v1/users";
    let data: responseItemType[];

    try {
        const response = await fetch(url);
        data = (await response.json()) as responseItemType[];
    } catch (err) {
        throw err;
    }

    const names = data
        .map((item: responseItemType) => `id: ${item.id}, name: ${item.name}`)
        .join("<br>");

    return names;
};

const routeAPIWeather = (
    query: WeatherQueryInterface
): WeatherDetailType => {
    const weather = "sunny";

    return {
        zipcode: query.zipcode,
        weather,
        temp: 35
    };
};

export { routeHello, routeAPINames, routeAPIWeather };

