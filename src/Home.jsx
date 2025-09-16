import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Container,
  Typography,
  Box,
  Paper,
  Select,
  MenuItem,
  FormControl,
  IconButton,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

function Home() {
  const [fromDistrict, setFromDistrict] = useState("");
  const [toDistrict, setToDistrict] = useState("");
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const anchorRef = useRef(null);

  const districts = [
    "Chennai, Tamil Nadu",
    "Coimbatore, Tamil Nadu",
    "Madurai, Tamil Nadu",
    "Salem, Tamil Nadu",
    "Trichy, Tamil Nadu",
    "Tirunelveli, Tamil Nadu",
  ];

  const handleSwap = () => {
    setFromDistrict(toDistrict);
    setToDistrict(fromDistrict);
  };

  const handleSearch = () => {
    if (!fromDistrict || !toDistrict || !date) {
      alert("Please select From, To and Date.");
      return;
    }

    const formattedDate = date.toISOString().split("T")[0];

    const buses = [
      {
        id: 1,
        name: "Red Bus",
        from: fromDistrict.split(",")[0].trim(),
        to: toDistrict.split(",")[0].trim(),
        price: 500,
        seatType: "Seater",
        seats: 40,
      },
      {
        id: 2,
        name: "Green Travels",
        from: fromDistrict.split(",")[0].trim(),
        to: toDistrict.split(",")[0].trim(),
        price: 600,
        seatType: "Sleeper",
        seats: 30,
      },
    ];

    navigate("/buses", {
      state: {
        buses,
        from: fromDistrict.split(",")[0].trim(),
        to: toDistrict.split(",")[0].trim(),
        date: formattedDate, // 👈 send date to bus list
      },
    });
  };

  const getFormattedParts = (dateObj) => {
    if (!dateObj) return null;
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = dateObj.toLocaleString("en-US", { month: "short" });
    const year = String(dateObj.getFullYear()).slice(-2);
    const weekday = dateObj.toLocaleString("en-US", { weekday: "long" });
    return { day, month, year, weekday };
  };

  const parts = date ? getFormattedParts(date) : null;

  return (
    <div className="home-bg">
      <Container sx={{ mt: 8, display: "flex", justifyContent: "center" }}>
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: "16px",
            width: "80%",
            maxWidth: "900px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Input Fields Row */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              mb: 3,
            }}
          >
            {/* From */}
            <Box sx={{ flex: 1, textAlign: "left", px: 2 }}>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <LocationOnIcon fontSize="small" color="primary" /> From
              </Typography>
              <FormControl fullWidth>
                <Select
                  value={fromDistrict}
                  onChange={(e) => setFromDistrict(e.target.value)}
                  displayEmpty
                  sx={{
                    "& .MuiSelect-select": {
                      fontWeight: fromDistrict ? "bold" : "normal",
                    },
                  }}
                >
                  <MenuItem value="">Select District</MenuItem>
                  {districts.map((d) => (
                    <MenuItem key={d} value={d} sx={{ fontWeight: "bold" }}>
                      {d}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Swap button */}
            <Box>
              <IconButton
                onClick={handleSwap}
                sx={{
                  backgroundColor: "#f1f1f1",
                  mx: 1,
                  "&:hover": { backgroundColor: "#e0e0e0" },
                }}
              >
                <SwapHorizIcon />
              </IconButton>
            </Box>

            {/* To */}
            <Box sx={{ flex: 1, textAlign: "left", px: 2 }}>
              <Typography
                variant="subtitle2"
                color="textSecondary"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <FlightTakeoffIcon fontSize="small" color="error" /> To
              </Typography>
              <FormControl fullWidth>
                <Select
                  value={toDistrict}
                  onChange={(e) => setToDistrict(e.target.value)}
                  displayEmpty
                  sx={{
                    "& .MuiSelect-select": {
                      fontWeight: toDistrict ? "bold" : "normal",
                    },
                  }}
                >
                  <MenuItem value="">Select District</MenuItem>
                  {districts.map((d) => (
                    <MenuItem key={d} value={d} sx={{ fontWeight: "bold" }}>
                      {d}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Travel Date */}
            <Box sx={{ flex: 1, textAlign: "left", px: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Travel Date
              </Typography>
              <Box
                ref={anchorRef}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                sx={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  p: 1.2,
                  cursor: "pointer",
                }}
                onClick={() => setOpen(true)}
              >
                {parts ? (
                  <Typography variant="body1" fontWeight="bold">
                    {parts.day} {parts.month}'{parts.year} ({parts.weekday})
                  </Typography>
                ) : (
                  <Typography variant="body1" color="gray">
                    Select Date
                  </Typography>
                )}
                <ArrowDropDownIcon fontSize="small" />
              </Box>
            </Box>

            {/* Hidden DatePicker */}
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                open={open}
                onClose={() => setOpen(false)}
                value={date}
                onChange={(newValue) => setDate(newValue)}
                minDate={new Date()}
                slotProps={{
                  textField: { sx: { display: "none" } },
                  popper: {
                    placement: "bottom-start",
                    anchorEl: anchorRef.current,
                    modifiers: [
                      {
                        name: "offset",
                        options: { offset: [0, 5] },
                      },
                    ],
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          {/* Search Button */}
          <Button
            variant="contained"
            onClick={handleSearch}
            sx={{
              background: "linear-gradient(to right, #4facfe, #00f2fe)",
              px: 8,
              py: 1.8,
              borderRadius: "30px",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            SEARCH
          </Button>
        </Paper>
      </Container>
    </div>
  );
}

export default Home;
