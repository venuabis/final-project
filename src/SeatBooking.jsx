import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Button, Typography, Container, Box, Paper } from "@mui/material";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

export default function SeatBooking() {
  const { busId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const bus = state?.bus;

  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`bookedSeats_${busId}`);
      if (saved) setBookedSeats(JSON.parse(saved));
    } catch (err) {
      console.error("Failed to load seats:", err);
    }
  }, [busId]);

  if (!bus) {
    return <Typography color="error">Bus not found!</Typography>;
  }

  const seatsPerRow = bus.seatType === "Seater" ? 4 : 2;
  const rows = Math.ceil(bus.seats / seatsPerRow);
  const ladiesSeats = [5, 6, 9, 10];
  const sleeperSpecialSeats =
    bus.seatType === "Sleeper" ? [bus.seats - 1, bus.seats] : [];

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const handleConfirm = () => {
    try {
      if (!selectedSeats.length) throw new Error("Select at least one seat.");
      const updatedBooked = [...bookedSeats, ...selectedSeats];
      setBookedSeats(updatedBooked);
      localStorage.setItem(
        `bookedSeats_${busId}`,
        JSON.stringify(updatedBooked)
      );

      const history = JSON.parse(localStorage.getItem("bookingHistory")) || [];
      const newBooking = {
        bus,
        selectedSeats,
        totalFare: selectedSeats.length * bus.price,
        date: bus.date,
      };
      localStorage.setItem(
        "bookingHistory",
        JSON.stringify([...history, newBooking])
      );

      navigate("/confirmation", {
        state: {
          bus,
          selectedSeats,
          totalFare: selectedSeats.length * bus.price,
        },
      });

      setSelectedSeats([]);
    } catch (err) {
      alert(err.message);
    }
  };

  const renderSeat = (seat) => {
    const isBooked = bookedSeats.includes(seat);
    const isSelected = selectedSeats.includes(seat);
    const isLadies = ladiesSeats.includes(seat);
    const isSleeperSpecial = sleeperSpecialSeats.includes(seat);

    return (
      <Button
        key={seat}
        onClick={() => toggleSeat(seat)}
        disabled={isBooked}
        variant="outlined"
        sx={{
          minWidth: bus.seatType === "Seater" ? 50 : 100,
          minHeight: 42,
          bgcolor: isBooked ? "#e0e0e0" : isSelected ? "#ff5722" : "#fff",
          color: isBooked ? "#666" : isSelected ? "#fff" : "#111",
          border: isBooked
            ? "1px solid #aaa"
            : isLadies
            ? "2px solid deeppink"
            : isSleeperSpecial
            ? "2px dashed purple"
            : "1.5px solid #1976d2",
          fontWeight: 600,
          borderRadius: bus.seatType === "Seater" ? 2 : 0,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        {seat}
      </Button>
    );
  };

  const renderRow = (rowIndex) => {
    const base = rowIndex * seatsPerRow;
    const seatsInRow = Array.from(
      { length: seatsPerRow },
      (_, i) => base + i + 1
    );
    const aisleGap = bus.seatType === "Seater" ? 35 : 20;

    return seatsInRow.map((seat, i) =>
      i === Math.floor(seatsPerRow / 2) ? (
        <React.Fragment key={seat}>
          <Box sx={{ width: aisleGap }} />
          {renderSeat(seat)}
        </React.Fragment>
      ) : (
        renderSeat(seat)
      )
    );
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      {/* Top Info */}
      <Paper
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          mb: 4,
          borderRadius: 2,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="caption" color="text.secondary">
            FROM
          </Typography>
          <Typography fontWeight={600}>{bus.from}</Typography>
          {bus.departureTime && (
            <Typography fontWeight={700}>{bus.departureTime}</Typography>
          )}
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            TO
          </Typography>
          <Typography fontWeight={600}>{bus.to}</Typography>
          {bus.arrivalTime && (
            <Typography fontWeight={700}>{bus.arrivalTime}</Typography>
          )}
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            DEPART
          </Typography>
          <Typography fontWeight={600}>
            {bus.date ? bus.date : "Select Date"}
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{ borderRadius: 5, px: 4 }}
        >
          CHANGE
        </Button>
      </Paper>

      {/* Seat Layout + Booking Summary */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
        }}
      >
        {/* Seat Layout */}
        <Paper
          sx={{
            flex: 2,
            p: 3,
            borderRadius: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, color: "primary.main", fontWeight: 600 }}
          >
            Select Your Seats ({bus.seatType})
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: `repeat(${Math.ceil(
                seatsPerRow / 2
              )}, auto) 20px repeat(${Math.floor(seatsPerRow / 2)}, auto)`,
              gap: "12px 16px",
              justifyContent: "center",
              mb: 3,
              p: 2,
              bgcolor: "#fff",
              borderRadius: 2,
            }}
          >
            {Array.from({ length: rows }).map((_, r) => (
              <React.Fragment key={r}>{renderRow(r)}</React.Fragment>
            ))}
          </Box>
        </Paper>

        {/* Booking Summary */}
        <Paper
          sx={{
            flex: 1,
            p: 3,
            borderRadius: 3,
            position: { xs: "static", md: "sticky" },
            top: 16,
            alignSelf: "start",
            bgcolor: "#fff",
            height: "fit-content",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              display: "flex",
              gap: 1,
              justifyContent: "center",
              alignItems: "center",
              mb: 2,
            }}
          >
            <EventSeatIcon color="primary" /> Selected:{" "}
            {selectedSeats.length ? selectedSeats.join(", ") : "None"}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 3,
              display: "flex",
              gap: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CurrencyRupeeIcon color="success" /> Total: ₹
            {bus.price * selectedSeats.length}
          </Typography>
          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={!selectedSeats.length}
            sx={{ borderRadius: 5, px: 5 }}
          >
            Confirm Booking
          </Button>
        </Paper>
      </Box>
    </Container>
  );
}
