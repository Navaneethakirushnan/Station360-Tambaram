const train = [
  {
    id: 1,
    trainNumber: "12693",
    trainName: "PearlCity SuperFast Express",
    source: "Tambaram",
    destination: "Tuticorin",
    departure: "7.45 PM",
    arrival: "6.00 AM",
    platform: "Platform 8",
    journeyDuration: "10 hours",
    intermediateStations: [
      "Vilupuram Jn",
      "Trichy Jn",
      "Madurai Jn"
    ],
    runningDays: ["Monday", "Tuesday",  "Wednesday", "Thursday", "Friday", "Sunday"]
  },

  {
    id: 2,
    trainNumber: "086323",
    trainName: "Nellai Superfast Express ",
    source: "Tambaram",
    destination: "Tirunelveli",
    departure: "10:00 PM",
    arrival: "9.00 AM",
    platform: "Platform 6",
    journeyDuration: "11 hours",
    intermediateStations: [
      "Vilupuram Jn",
      "Trichy Jn",
      "Madurai Jn",
      "Kovilpatti Jn"
    ],
    runningDays: ["Monday", "Tuesday", "Thursday", "Saturday"]
  },

  {
    id: 3,
    trainNumber: "097437",
    trainName: " Sethu SF Express",
    source: "Tambaram",
    destination: "Ramanathapuram",
    departure: "7.30 PM",
    arrival: "06:30AM",
    platform: "Platform 7",
    journeyDuration: "9 hours",
    intermediateStations: [
      "Vilupuram Jn",
      "Trichy Jn",
      "Sivagangai Jn"
    ],
    runningDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
  }
];

export default train;