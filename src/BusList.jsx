import { useNavigate, useLocation } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Container,
  CardMedia,
  Grid,
  Box,
  Paper,
} from "@mui/material";
import { useState } from "react";

function BusList() {
  const navigate = useNavigate();
  const location = useLocation();

  // Search data from Home.jsx
  const search = location.state || { from: "", to: "", date: "" };

  // ✅ Dummy Bus Data (with departure & arrival time)
  const buses = [
    {
      id: 1,
      name: "KPN Travels",
      from: "Chennai",
      to: "Madurai",
      departureTime: "08:00 PM",
      arrivalTime: "02:00 AM",
      seats: 30,
      price: 600,
      acType: "AC",
      seatType: "Seater",
      img: "/images/bus1.avif",
    },
    {
      id: 2,
      name: "SRS Travels",
      from: "Coimbatore",
      to: "Trichy",
      departureTime: "09:30 PM",
      arrivalTime: "05:30 AM",
      seats: 25,
      price: 450,
      acType: "Non-AC",
      seatType: "Seater",
      img: "/images/bus2.avif",
    },
    {
      id: 3,
      name: "VRL Travels",
      from: "Chennai",
      to: "Trichy",
      departureTime: "11:00 AM",
      arrivalTime: "05:00 PM",
      seats: 20,
      price: 900,
      acType: "AC",
      seatType: "Sleeper",
      img: "/images/bus3.webp",
    },
    {
      id: 4,
      name: "Orange Travels",
      from: "Madurai",
      to: "Salem",
      departureTime: "01:00 PM",
      arrivalTime: "07:00 PM",
      seats: 18,
      price: 750,
      acType: "Non-AC",
      seatType: "Sleeper",
      img: "/images/bus4.jpg",
    },
    {
      id: 5,
      name: "KSRTC",
      from: "Chennai",
      to: "Tirunelveli",
      departureTime: "03:00 AM",
      arrivalTime: "09:00 AM",
      seats: 40,
      price: 300,
      acType: "AC",
      seatType: "Seater",
      img: "/images/bus5.jpg",
    },
  ];

  // Filter States
  const [filterAC, setFilterAC] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterTime, setFilterTime] = useState(""); // time category
  const [priceRange, setPriceRange] = useState([200, 1000]);

  const handlePriceChange = (_, newValue) => setPriceRange(newValue);

  // ✅ Time category function
  const getTimeCategory = (time) => {
    const [hours, modifier] = time.split(" ");
    let [h] = hours.split(":").map(Number);
    if (modifier === "PM" && h !== 12) h += 12;
    if (modifier === "AM" && h === 12) h = 0;

    if (h >= 0 && h < 6) return "early"; // 12AM–6AM
    if (h >= 6 && h < 12) return "morning"; // 6AM–12PM
    if (h >= 12 && h < 18) return "afternoon"; // 12PM–6PM
    return "night"; // 6PM–12AM
  };

  // ✅ Filtering
  const filteredBuses = buses.filter((bus) => {
    const matchesRoute =
      !search.from && !search.to
        ? true // no search → show all buses
        : bus.from === search.from && bus.to === search.to;

    const matchesAC = filterAC === "" ? true : bus.acType === filterAC;
    const matchesSeatType =
      filterType === "" ? true : bus.seatType === filterType;
    const matchesPrice =
      bus.price >= priceRange[0] && bus.price <= priceRange[1];
    const matchesTime =
      filterTime === ""
        ? true
        : getTimeCategory(bus.departureTime) === filterTime;

    return (
      matchesRoute &&
      matchesAC &&
      matchesSeatType &&
      matchesPrice &&
      matchesTime
    );
  });

  const handleClearFilters = () => {
    setFilterAC("");
    setFilterType("");
    setFilterTime("");
    setPriceRange([200, 1000]);
  };

  return (
    <Container>
      <Grid container spacing={3}>
        {/* Filters */}
        <Grid item xs={12} md={3}>
          <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h6" sx={{ color: "#1976d2" }}>
                Filters
              </Typography>
              <Button size="small" onClick={handleClearFilters}>
                Clear
              </Button>
            </Box>

            {/* AC Filter */}
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              AC
            </Typography>
            <Box display="flex" gap={1} mb={2}>
              <Button
                variant={filterAC === "AC" ? "contained" : "outlined"}
                onClick={() => setFilterAC(filterAC === "AC" ? "" : "AC")}
              >
                AC
              </Button>
              <Button
                variant={filterAC === "Non-AC" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterAC(filterAC === "Non-AC" ? "" : "Non-AC")
                }
              >
                Non-AC
              </Button>
            </Box>

            {/* Seat Type */}
            <Typography variant="subtitle1">Seat type</Typography>
            <Box display="flex" gap={1} mb={2}>
              <Button
                variant={filterType === "Seater" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterType(filterType === "Seater" ? "" : "Seater")
                }
              >
                Seater
              </Button>
              <Button
                variant={filterType === "Sleeper" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterType(filterType === "Sleeper" ? "" : "Sleeper")
                }
              >
                Sleeper
              </Button>
            </Box>

            {/* Pickup Time */}
            <Typography variant="subtitle1">Pick up Time</Typography>
            <Box display="grid" gridTemplateColumns="1fr 1fr" gap={1}>
              <Button
                variant={filterTime === "early" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterTime(filterTime === "early" ? "" : "early")
                }
              >
                12AM-6AM
              </Button>
              <Button
                variant={filterTime === "morning" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterTime(filterTime === "morning" ? "" : "morning")
                }
              >
                6AM-12PM
              </Button>
              <Button
                variant={filterTime === "afternoon" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterTime(filterTime === "afternoon" ? "" : "afternoon")
                }
              >
                12PM-6PM
              </Button>
              <Button
                variant={filterTime === "night" ? "contained" : "outlined"}
                onClick={() =>
                  setFilterTime(filterTime === "night" ? "" : "night")
                }
              >
                6PM-12AM
              </Button>
            </Box>

            {/* Price */}
            <Typography variant="subtitle1" sx={{ mt: 2 }}>
              Price Range
            </Typography>
            <input
              type="range"
              min="200"
              max="1000"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([priceRange[0], Number(e.target.value)])
              }
              style={{ width: "100%" }}
            />
            <Box display="flex" justifyContent="space-between">
              <Typography color="green" fontWeight="bold">
                ₹{priceRange[0]}
              </Typography>
              <Typography color="green" fontWeight="bold">
                ₹{priceRange[1]}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Bus List */}
        <Grid item xs={12} md={9}>
          <Typography variant="h5" sx={{ my: 2, color: "#1976d2" }}>
            Available Buses ({filteredBuses.length})
          </Typography>
          <Grid container spacing={2}>
            {filteredBuses.length > 0 ? (
              filteredBuses.map((bus) => (
                <Grid item xs={12} sm={6} md={4} key={bus.id}>
                  <Card
                    sx={{
                      borderRadius: 2,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="160"
                      image={bus.img}
                      alt={bus.name}
                    />
                    <CardContent>
                      <Typography variant="h6" sx={{ color: "#ff7043" }}>
                        {bus.name}
                      </Typography>

                      {/* FROM / TO with time */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mt: 1,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="subtitle2"
                            color="text.secondary"
                          >
                            FROM
                          </Typography>
                          <Typography fontWeight={600}>{bus.from}</Typography>
                          <Typography fontWeight={700} color="primary">
                            {bus.departureTime}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography
                            variant="subtitle2"
                            color="text.secondary"
                          >
                            TO
                          </Typography>
                          <Typography fontWeight={600}>{bus.to}</Typography>
                          <Typography fontWeight={700} color="primary">
                            {bus.arrivalTime}
                          </Typography>
                        </Box>
                      </Box>

                      {/* Date display */}
                      <Typography
                        variant="subtitle2"
                        color="secondary"
                        sx={{ mt: 1 }}
                      >
                        Date: {search.date || "Select Date"}
                      </Typography>

                      <Typography
                        variant="h6"
                        sx={{ color: "green", fontWeight: "bold", mt: 1 }}
                      >
                        ₹{bus.price}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#1976d2" }}>
                        {bus.acType} | {bus.seatType}
                      </Typography>

                      <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 1, backgroundColor: "#1976d2" }}
                        onClick={() =>
                          navigate(`/seat-booking/${bus.id}`, {
                            state: { bus: { ...bus, date: search.date } },
                          })
                        }
                      >
                        Book Now
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography color="error">
                No buses found for this route or filter.
              </Typography>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}

export default BusList;
