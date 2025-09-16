import { useLocation, useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Divider,
} from "@mui/material";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";

function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const { bus, selectedSeats, totalFare } = location.state || {};

  const bookingExists =
    bus && Array.isArray(selectedSeats) && selectedSeats.length > 0;

  return (
    <Container maxWidth="sm" style={{ marginTop: "40px" }}>
      <Card
        elevation={6}
        style={{
          borderRadius: "16px",
          background: "#fdfdfd",
          overflow: "hidden",
        }}
      >
        <CardContent style={{ padding: "24px" }}>
          {bookingExists ? (
            <>
              {/* Header */}
              <Box display="flex" alignItems="center" gap={1} mb={3}>
                <CheckCircleOutlineIcon color="success" fontSize="large" />
                <Typography variant="h4" fontWeight="bold">
                  Booking Confirmed
                </Typography>
              </Box>

              {/* From → To */}
              <Box mb={2} textAlign="center">
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  color="primary"
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                  gap={1}
                >
                  {bus.from} <SwapHorizIcon color="primary" /> {bus.to}
                </Typography>
              </Box>

              <Divider style={{ borderStyle: "dashed", margin: "16px 0" }} />

              {/* Departure Time */}
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <AccessTimeIcon style={{ color: "#9c27b0" }} />
                <Typography
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "inherit",
                  }}
                >
                  Departure: {bus.departureTime || "N/A"}
                </Typography>
              </Box>

              {/* Date */}
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <AccessTimeIcon style={{ color: "#4caf50" }} />
                <Typography
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "inherit",
                  }}
                >
                  Date: {bus.date || "N/A"}
                </Typography>
              </Box>

              {/* Seats */}
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <EventSeatIcon style={{ color: "#4caf50" }} />
                <Typography
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    color: "inherit",
                  }}
                >
                  Seats: {selectedSeats.join(", ")}
                </Typography>
              </Box>

              {/* Bus Name */}
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Typography
                  variant="subtitle1"
                  fontStyle="italic"
                  style={{ color: "#ff5722", fontWeight: "bold" }}
                >
                  Bus: {bus.name}
                </Typography>
              </Box>

              {/* Total Fare */}
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <AttachMoneyIcon style={{ color: "#1976d2" }} />
                <Typography
                  style={{
                    fontSize: "1rem",
                    fontWeight: "bold",
                    color: "inherit",
                  }}
                >
                  Total Fare: ₹{totalFare}
                </Typography>
              </Box>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => navigate("/")}
              >
                Back to Home
              </Button>
            </>
          ) : (
            <>
              <Box display="flex" alignItems="center" gap={1} mb={2}>
                <ErrorOutlineIcon color="error" fontSize="large" />
                <Typography variant="h5" color="error">
                  No booking found!
                </Typography>
              </Box>

              <Typography variant="body1" mb={2}>
                Please book your ticket first before accessing this page.
              </Typography>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => navigate("/")}
              >
                Go to Home
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}

export default Confirmation;
