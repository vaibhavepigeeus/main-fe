import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Grid,useMediaQuery, useTheme } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function MyComponent() {
  const [detailsExpanded, setDetailsExpanded] = React.useState(false);
  const [historyExpanded, setHistoryExpanded] = React.useState(false);

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const handleDetailsAccordionChange = () => {
    setDetailsExpanded(!detailsExpanded);
  };

  const handleHistoryAccordionChange = () => {
    setHistoryExpanded(!historyExpanded);
  };

  return (
    <div style={{ marginLeft: "1px", marginBottom: "5px" }}>
      {/* Details Accordion */}
      <Accordion expanded={detailsExpanded} onChange={handleDetailsAccordionChange} sx={{ width: isSmallScreen ? "100%" : "50%" }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="details-panel" id="details-panel-header">
          Details
        </AccordionSummary>
        <AccordionDetails>
          {/* Details Panel Content */}
          <Grid container spacing={1} marginBottom={3}>
            <Grid item md={12}>
              <Grid marginBottom={1}>
                <Grid item color={"#555"} fontWeight={"medium"}>
                  Logs Created By
                </Grid>
                <Grid item fontWeight={"bold"}>
                  testing
                </Grid>
              </Grid>
              <Grid marginBottom={1}>
                <Grid item color={"#555"} fontWeight={"medium"}>
                  Created Time
                </Grid>
                <Grid item fontWeight={"bold"}>
                  {/* Display Created Time */}
                  12:35 pm
                </Grid>
              </Grid>
              {/* Add more grid items for details */}
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* History Accordion */}
      <Accordion expanded={historyExpanded} onChange={handleHistoryAccordionChange} sx={{ width: isSmallScreen ? "100%" : "50%" }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="history-panel" id="history-panel-header">
          History
        </AccordionSummary>
        <AccordionDetails>
          {/* History Panel Content */}
          <Grid container spacing={1} marginBottom={3}>
            <Grid item md={12}>
              <Grid marginBottom={1}>
                <Grid item color={"#555"} fontWeight={"medium"}>
                  Updated By
                </Grid>
                <Grid item fontWeight={"bold"}>
                  testing2
                </Grid>
              </Grid>
              <Grid marginBottom={1}>
                <Grid item color={"#555"} fontWeight={"medium"}>
                  Updated Time
                </Grid>
                <Grid item fontWeight={"bold"}>
                  {/* Display Created Time */}
                  8:35 pm
                </Grid>
              </Grid>
              {/* Add more grid items for details */}
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
    </div>
  );
}
