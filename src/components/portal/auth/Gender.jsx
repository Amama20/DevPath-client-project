import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";

export default function Gender({ setFieldValue }) {
  const genderChnage = (e, value) => {
    setFieldValue("gender", e.target.value);
  };

  return (
    <FormControl>
      <FormLabel id="demo-radio-buttons-group-label">Select Gender</FormLabel>
      <RadioGroup
        aria-labelledby="demo-radio-buttons-group-label"
        defaultValue="female"
        name="radio-buttons-group"
      >
        <div style={{ display: "flex" }}>
          <FormControlLabel
            onChange={(e, value) => genderChnage(e, value)}
            value="female"
            control={<Radio />}
            label="Female"
          />
          <FormControlLabel
            onChange={(e, value) => genderChnage(e, value)}
            value="male"
            control={<Radio />}
            label="Male"
          />
        </div>
      </RadioGroup>
    </FormControl>
  );
}
