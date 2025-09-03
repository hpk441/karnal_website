export async function GET() {
  const overpassUrl = 'https://overpass-api.de/api/interpreter';

  const query = `
    [out:json];
    (
      node["shop"](29.6700,76.9700,29.7400,77.0600);
    );
    out body;
  `;

  try {
    const response = await fetch(overpassUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'KarnalBusinessApp/1.0'
      },
      body: `data=${encodeURIComponent(query)}`
    });

    const raw = await response.text();
    const data = JSON.parse(raw);

    if (!data.elements || data.elements.length === 0) {
      return new Response(JSON.stringify([]), { status: 200 });
    }

    const imageList = [
      "/business-images/super.jpeg",
      "/business-images/tata.jpeg",
      "/business-images/sai.png",
      "/business-images/gift.png",
      "/business-images/med.png",
      "/business-images/veg.png",
      "/business-images/atta.png",
      "/business-images/pipe.png",
      "/business-images/be.png",
      "/business-images/giftt.png"
    ];

    const startLat = 30.7046; 
    const startLon = 76.7179;

    const businesses = data.elements
      .filter(el => el.tags?.name)
      .slice(0, 10)
      .map((el, i) => ({
        id: el.id,
        name: el.tags.name,
        category: el.tags.shop || 'General',
        address: `${el.tags['addr:street'] || 'Street'}, ${el.tags['addr:city'] || 'Karnal'}`,
        location: {
          lat: el.lat || el.center?.lat,
          lon: el.lon || el.center?.lon,
        },
        image: imageList[i % imageList.length],
        directionsUrl: `https://maps.openrouteservice.org/directions?n1=${el.lat}&n2=${el.lon}&n3=14&a=${startLat},${startLon},${el.lat},${el.lon}&b=0&c=0&k1=en-US&k2=km`
      }));

    return new Response(JSON.stringify(businesses), {
      headers: { 'Content-Type': 'application/json' },
      status: 200
    });
  } catch (err) {
    console.error('Fetch error:', err);
    return new Response(JSON.stringify({ error: err.message || 'Unknown error' }), {
      status: 500
    });
  }
}
