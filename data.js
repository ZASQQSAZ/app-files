var APP_DATA = {
  "scenes": [
    {
      "id": "0-sector-clase-alta",
      "name": "sector clase alta",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0873022730653954,
          "pitch": 1.1319017202608723,
          "rotation": 0,
          "target": "1-sector-medio"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sector-medio",
      "name": "sector medio",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.711347173900549,
          "pitch": 1.525172355573777,
          "rotation": 0,
          "target": "2-sector-bajo-maquinaria"
        },
        {
          "yaw": 2.5283551704605713,
          "pitch": -1.3139793245664464,
          "rotation": 0,
          "target": "0-sector-clase-alta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-sector-bajo-maquinaria",
      "name": "sector bajo maquinaria",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 720,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.4688850639557067,
          "pitch": -1.3217253538681941,
          "rotation": 0,
          "target": "1-sector-medio"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Probres",
  "settings": {
    "mouseViewMode": "qtvr",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
