import React from 'react';
import Sidebar from './Sidebar';
import { styled } from '@mui/system';
import dashboardSchema from './img/dashboardSchema.svg';
import { ValidatorForm, TextValidator } from 'react-material-ui-form-validator';
import { Autocomplete } from '@mui/lab';
// import Switch from "react-switch";
import dashboard from './img/dashboard.svg';
import {
  Box,
  Grid,
  Typography,
  Paper,
  Table,
  TableHead,
  TableCell,
  TableBody,
  IconButton,
  Icon,
  TableRow,
  Button,
  Tooltip,
} from '@mui/material';
import { grey } from '@mui/material/colors';

// import { useTheme, styled } from "@mui/system";
// import TablePagination from "@mui/material/TablePagination";
// Custom styling for the Paper component
const StyledPaper = styled(Paper)(({ theme }) => ({
  backgroundColor: grey,
  padding: '8px',
  textAlign: 'center',
  borderRadius: '6px',
  minWidth: '100px',
  minHeight: '78px',
  width: '100%', // Set width as a percentage or remove it
}));
const TextField = styled(TextValidator)(() => ({
  width: '100%',
  // marginBottom: "16px",
}));
const AutoComplete = styled(Autocomplete)(() => ({
  width: 300,
  // marginBottom: "16px",
}));
// style={{backgroundColor: '#313539',marginLeft: '46px',borderRadius: '5px', paddingLeft: '12px'// search box

const GridDashboard ={
  display: 'flex',
  flexDirection: 'column',
  marginTop: '5.7%',
  marginLeft: '0%',
  marginRight: '10%',
}

export default function Dashboard() {
  return (
    <Grid
      container
      style={GridDashboard}
      clsssName='dashboardW-100vw'
    >
      {/* <div style={{ display: "flex",width:'45vw',marginLeft:'0%'}}>
  <Grid item xs={12} sm={6} md={4} >
    <StyledPaper style={{ background: '#272A2E', width: '200px', padding: '10px', margin: '10%' }}>
      <img src={dashboard} alt="Icon 1" style={{ width: '24px', height: '24px', borderRadius: '2%' }} />
      <Typography variant="h6" style={{ marginLeft: '15px', marginTop: '4px', wordWrap: 'break-word', fontSize: '12px', color: '#FFFFFF', textAlign: 'center' }}>
        User Maintenance
      </Typography>
    </StyledPaper>
  </Grid>
  <Grid item xs={12} sm={6} md={4} >
    <StyledPaper style={{ background: '#272A2E', width: '200px', padding: '10px', margin: '10%' }}>
      <img src={dashboard} alt="Icon 1" style={{ width: '24px', height: '24px', borderRadius: '2%' }} />
      <Typography variant="h6" style={{ marginLeft: '15px', marginTop: '4px', wordWrap: 'break-word', fontSize: '12px', color: '#FFFFFF', textAlign: 'center' }}>
        User Maintenance
      </Typography>
    </StyledPaper>
  </Grid>
  <Grid item xs={12} sm={6} md={4} >
    <StyledPaper style={{ background: '#272A2E', width: '200px', padding: '10px', margin: '10%' }}>
      <img src={dashboard} alt="Icon 1" style={{ width: '24px', height: '24px', borderRadius: '2%' }} />
      <Typography variant="h6" style={{ marginLeft: '15px', marginTop: '4px', wordWrap: 'break-word', fontSize: '12px', color: '#FFFFFF', textAlign: 'center' }}>
        User Maintenance
      </Typography>
    </StyledPaper>
  </Grid>

</div>  */}
    </Grid>
  );
}
