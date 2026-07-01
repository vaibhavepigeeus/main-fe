import React, { useState, useEffect } from 'react'
import { Grid } from '@mui/material'
import { useTheme, Box, styled } from '@mui/system'
import { ValidatorForm, TextValidator } from 'react-material-ui-form-validator'
import { Card } from '@mui/material'
import { Autocomplete } from '@mui/lab'
import {
    Table,
    TableHead,
    TableCell,
    TableBody,
    IconButton,
    Icon,
    TableRow,
    Button,
    Tooltip,
} from '@mui/material'

import Dialog from '@mui/material/Dialog'
// import adminUser from "../../image/adminUser.svg"
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import csvfile from '../img/csvfile.svg'
import { format } from 'date-fns';
import './documents.css'
// import '../documents/userManagement.css'
import axios from 'axios'
const TextField = styled(TextValidator)(() => ({
  width: '100%',
  marginBottom: '16px',
  backgroundColor:"black"
}))
const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',

  background: '#0E0E23',

}))
const SubTitle = styled('span')(() => ({
  fontSize: '0.8rem',
  fontWeight: '500',
  textTransform: 'uppercase',
  color: '#fff',
  marginBottom: '10px',
}))
const AutoComplete = styled(Autocomplete)(() => ({
  width: 300,
  marginBottom: '16px',
}))
 export default function DocumentsList() {
  const [documentsList,setDocList]= useState([]);
  const [uploadOPen, setUploadOpen] = useState(false);
  const [formdata,setFormData] = useState({docName:'',docFile:'',docDate:'',document_type:''})
  const getDocsList =() =>{
axios.get('http://ec2-107-22-45-150.compute-1.amazonaws.com:8000/api/documents/document_upload/')
.then(resp=>{
  if(resp.status===200){
      setDocList(resp.data)
  }else{
      setDocList([])
  }
})
.catch(error => {
  // Handle the error
  console.error('Error making get request:', error);
});
  }
  const docTypeOpt =[
    { id: 'BDX', label: "BDX" },
    { id: 'Bank statement', label: "Bank statement" },
    {id:'ROE',label:"ROE"}
];
function getSelectedItem(id, data = [], multiple = '', label = '') {
  const item = data.find((opt) => {
      if (label) {
          if (opt.label == id) return opt
      } else {
          if (opt.id == id) return opt
      }
  })
  if (multiple) {
      return item || []
  } else {
      return item || null
  }
}
function changeDropdownValue(type, e) {
  if (e) {
      var value = e.id
  } else {
      var value = ""
  }
  setFormData((formData) => ({
      ...formData,
      [type]: value,
  }));
}
  const handleDateChange = (newDate) => {
//     setFormData((formData) => ({
//       ...formData,
//       docDate:format(newDate, 'yyyy-MM-dd')
//       // name: data.user_name,
//       // status: data.status,
//       // role: data.role,
//       // email:data.email,
//       // id:data.id
//   }))
    // setSelectedDate(newDate);
    // You can perform additional actions here based on the new selected date
    const formattedDate = newDate ? new Date(newDate, 'yyyy-MM-dd') : null;

  };
  useEffect(()=>{
    getDocsList()
  },[])
    return (
      <div style={{position:"fixed",top:"13%"}}>
         {/* position: "fixed", top: "17%", left: "18%", */}
      <Grid container style={{zIndex:9999,paddingTop:"10px",paddingLeft:"45px"}}>
        <Grid item lg={6} md={8} sm={6} xs={6}>
          Home / DocumentsList
        </Grid>
        <Grid item lg={6} md={4} sm={6} xs={6} style={{ marginLeft: "30%" ,marginTop:'-1%'}}>
          <Button variant="contained" color="primary" className="whitebg" onClick={()=>setUploadOpen(true)}>
            Upload
          </Button>
        </Grid>
      </Grid>
      <Box marginRight={'10%'} marginLeft={'3%'}  className="box" style={{overflowY:'scroll',height:"600px"}} >
                <StyledCard elevation={7} className="searchdiv" style={{}}>
                    <ValidatorForm
                     style={{ backgroundColor :'#272A2E',width:'100vw'}}
                        // onSubmit={handleSubmitSearch} onError={() => null}
                        className="leadsearch customform">
                        <Grid container spacing={1}>
                            <Grid item lg={4} md={4} sm={12} xs={12}>
                            <label>document_type</label>
                                <AutoComplete
                                    className="dropdown"
                                    fullWidth
                                    options={docTypeOpt}
                                    
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, value) => changeDropdownValue('role', value)}
                                    inputValue={formdata.document_type}
                                    value={formdata.document_type}
                                    defaultValue={getSelectedItem(
                                        formdata.docDate,
                                        docTypeOpt
                                    )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            className="required"
                                            label="document_type"
                                            name="document_type"
                                            placeholder="document_type"
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid item lg={4} md={4} sm={12} xs={12}>
                                <label>Date</label>
                                <div style={{marginTop:'-3%'}}>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={['DatePicker']}>
                                  <DatePicker label="Basic date picker" 
                                  // value={selectedDate}
                                  onChange={handleDateChange}
                                  />
                                </DemoContainer>
                              </LocalizationProvider>
                              </div>
                            </Grid>
                            
                            <Grid item lg={4} md={4} sm={12} xs={12}>
                                <div className='shareholder-repo-search'>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        className="whitebg shareholder-clear"
                                        type="submit"
                                        
                                        >
                                        Search
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        className="whitebg shareholder-clear "
                                        // onClick={handleClearDropdownValues}
                                        color="primary"
                                        style={{marginTop:'25px',marginLeft:'10px'}}
                                    >
                                        Clear
                                    </Button>
                                </div>
                            </Grid>
                        </Grid>
                    </ValidatorForm>
                </StyledCard>
                <SubTitle>documents</SubTitle>
                <Grid container spacing={5} className="folderss" style={{margin:'0%'}}>
                        {documentsList.length>0&&documentsList.map((item,index)=>{
                          return(
                            <Grid
                            item
                            lg={3}
                            md={3}
                            sm={3}
                            xs={12}
                            key={index}
                            style={{backgroundColor :'#272A2E',margin:'1%',borderRadius:'8px',padding:'25px'}}
                        >
                            <div className="singlefilefol" >
                            <div className="folderfileName" style={{paddingTop:"5px"}}>
                                    <Icon fontSize="medium">
                                        <img src={csvfile}/>
                                    </Icon>{' '}
                                    <span style={{fontSize:'12px'}}>
                                        {item.document_name}
                                    </span>
                                </div>
                                <Icon
                                    fontSize="medium"
                                    className="more_horiz"
                                    // onClick={(e) =>
                                    //     handleClicksubfoldermenu(
                                    //         e,
                                    //         extractfiles
                                    //     )
                                    // }
                                    style={{float:'right',marginTop:'-20%'}}
                                >
                                    more_horiz
                                </Icon>
                                <div className="folderfileDetail"> docType:{item.document_type} {' ,'} docDate: {item.document_date}</div>
                            </div>
                        </Grid>
                          )
                        })
                                       
                                       }
                                    {/* )
                                })}
                            </>
                        )} */}
                    </Grid>
            </Box>
            <Dialog
                open={uploadOPen}
                disableBackdropClick
                disableEscapeKeyDown
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                {'optionType' || 'Add' } {'  '}{'User'}
                </DialogTitle>
                <DialogContent>
                <StyledCard elevation={6} className="searchdiv" >
                    <ValidatorForm
                    //  style={{ backgroundColor :'#272A2E'}}
                         onError={() => null}
                        className="leadsearch customform" style={{}}>
                        <Grid container spacing={3}>
                        <Grid item lg={3} md={3} sm={6} xs={6}>
                                <label>document_type</label>
                                <AutoComplete
                                    className="dropdown"
                                    fullWidth
                                    options={docTypeOpt}
                                    
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, value) => changeDropdownValue('role', value)}
                                    inputValue={formdata.document_type}
                                    value={formdata.document_type}
                                    defaultValue={getSelectedItem(
                                        formdata.docDate,
                                        docTypeOpt
                                    )}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            className="required"
                                            label="document_type"
                                            name="document_type"
                                            placeholder="document_type"
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid item lg={6} md={6} sm={6} xs={12}>
                            <label>Date</label>
                                <div style={{marginTop:'-3%'}}>
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={['DatePicker']}>
                                  <DatePicker label="Basic date picker" 
                                  onChange={handleDateChange}/>
                                </DemoContainer>
                              </LocalizationProvider>
                              </div>
                            </Grid>
                           
                            
                            <Grid item lg={12} md={12} sm={12} xs={12}>
                                <label>Status</label>
                                <AutoComplete
                                    // disabled={['view','delete'].includes(optionType)}
                                    className="dropdown"
                                    fullWidth
                                    // options={statusopt}
                                    // getOptionLabel={(option) => option.label}
                                    // onChange={(event, value) => changeDropdownValue('status', value)}
                                    // inputValue={formdata.status}
                                    // value={formdata.status}
                                    // defaultValue={formdata.status}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            className="required"
                                            label="Status"
                                            name="status"
                                            placeholder="Status"
                                        />
                                    )}
                                />
                            </Grid>
                        </Grid>
                    </ValidatorForm>
                </StyledCard>
                    {/* <DialogContentText id="alert-dialog-description"></DialogContentText> */}
                </DialogContent>
                <DialogActions>
                    
                    {<Button color="primary" variant="contained" className="whitebg"  >
                        submit
                    </Button>}
                    <Button variant="outlined" className="whitebg" style={{ textTransform: "uppercase" }} color="primary" onClick={()=>setUploadOpen(false)}>
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>
      </div>
      
    );

}
