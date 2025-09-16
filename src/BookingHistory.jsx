import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Box,
} from "@mui/material";

import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";

export default function BookingHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("bookingHistory")) || [];
    setHistory(savedHistory);
  }, []);

  const handleCancel = (index) => {
    if (window.confirm("Are you sure you want to cancel this ticket?")) {
      const updatedHistory = history.filter((_, i) => i !== index);
      setHistory(updatedHistory);
      localStorage.setItem("bookingHistory", JSON.stringify(updatedHistory));
    }
  };

  return (
    <Container>
      <Typography
        variant="h4"
        sx={{ my: 3, fontWeight: "bold", color: "#1976d2" }}
      >
        Booking History
      </Typography>

      <Grid container spacing={4}>
        {history.length > 0 ? (
          history.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                  overflow: "hidden",
                  padding: 2,
                }}
              >
                <CardContent sx={{ padding: 3 }}>
                  {/* From → To */}
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    mb={2}
                  >
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      color="primary"
                      sx={{ mr: 1 }}
                    >
                      {item.bus?.from || "Unknown"}
                    </Typography>
                    <SwapHorizIcon fontSize="medium" color="primary" />
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      color="primary"
                      sx={{ ml: 1 }}
                    >
                      {item.bus?.to || "Unknown"}
                    </Typography>
                  </Box>

                  {/* Date & Time */}
                  <Box display="flex" justifyContent="space-between" mb={2}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <CalendarTodayIcon
                        fontSize="medium"
                        sx={{ color: "green" }}
                      />
                      <Typography variant="body1" fontWeight="bold">
                        {item.bus?.date || "N/A"}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center" gap={1}>
                      <AccessTimeIcon
                        fontSize="medium"
                        sx={{ color: "#1976d2" }}
                      />
                      <Typography variant="body1" fontWeight="bold">
                        {item.bus?.departureTime || "N/A"}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Seats */}
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                    mb={2}
                    sx={{
                      px: 2,
                      py: 1,
                      backgroundColor: "#c8e6c9",
                      borderRadius: 2,
                      fontWeight: "bold",
                      fontSize: "1.1rem",
                      color: "#2e7d32",
                    }}
                  >
                    <EventSeatIcon fontSize="medium" />
                    {item.selectedSeats.join(", ")}
                  </Box>

                  {/* Bus Name */}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    fontStyle="italic"
                    sx={{ color: "#ff7043", mb: 2 }}
                  >
                    {item.bus?.name || "Unknown Bus"}
                  </Typography>

                  {/* Bottom row: Fare + Cancel */}
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box display="flex" alignItems="center" gap={1}>
                      <AttachMoneyIcon
                        fontSize="medium"
                        sx={{ color: "#1976d2" }}
                      />
                      <Typography variant="body1" fontWeight="bold">
                        {item.totalFare}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      color="error"
                      size="medium"
                      onClick={() => handleCancel(index)}
                    >
                      Cancel
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Typography variant="h6" color="error">
            No booking history found.
          </Typography>
        )}
      </Grid>
    </Container>
  );
}
