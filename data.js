var APP_DATA = {
  "scenes": [
    {
      "id": "0-bedspace",
      "name": "BEDSPACE",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": -2.623098885922788,
          "pitch": 0.025451001705077303,
          "rotation": 10.995574287564278,
          "target": "1-dressing-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-dressing-area",
      "name": "DRESSING AREA",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 3.116093848555032,
          "pitch": 0.024102555879244036,
          "rotation": 1.5707963267948966,
          "target": "0-bedspace"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Mr PATIL_DARK BEDROOM",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
