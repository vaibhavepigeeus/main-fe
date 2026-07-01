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

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dialog from '@mui/material/Dialog'
// import adminUser from "../../image/adminUser.svg"
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import csvfile from '../img/csvfile.svg'
// import { compareAsc, format } from "date-fns";
import './documents.css'
import axios from 'axios'
import IconCloudSvg from '../img/cloudcomputing.svg'
import Typography from '@mui/material/Typography'
import { Menu, MenuItem } from '@mui/material'
import { commonToast } from '../common'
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
  
  const inputRef = React.useRef(null)
  const [documentsList,setDocList]= useState([]);
  const [uploadOPen, setUploadOpen] = useState(false);
  const [formdata,setFormData] = useState({docName:'',file:'',docDate:'',document_type:''});
  const [searching,setSearchable] = useState(false)
  const [uploadedFiles, setuploadedFiles] = useState({name:'',size:''});
  const [searchArray,setSearchAray] = useState([])
  const [optionType,setOptType] = useState('')
  const [anchorEl, setAnchorEl] = useState(null)
  
  const [fileSelected, setfileSelected] = useState({})
  const submeuopen = Boolean(anchorEl)
  const handleBrowseClick = () => {
    inputRef.current.click()
}
const ITEM_HEIGHT = 60
function handleClicksubmenu(event, record) {
  setAnchorEl(event.currentTarget)
  setfileSelected(record)
}
function handleClosesubmenu() {
  setAnchorEl(null)
}
function handleClickOpen(type, record) {
  setUploadOpen(true)
  setOptType(type)
  record!==''&&setFormData((formData) => ({
          ...formData,
         'docName':record.document_name,
         'docDate':record.document_date,
         'file':record.document_file,
         'document_type':record.document_type,
         'id':record.id
      }))
  setAnchorEl(null)
 
  
}
      const handleUploadFile=()=>{
        if(formdata.file&&formdata.document_type&&formdata.docDate){
        var formData = new FormData();
        formData.append('document_name', formdata.docName)
        formData.append('document_date', formdata.docDate)
        uploadedFiles.name!==''&&formData.append('document_file', formdata.file)
        formData.append('document_type', formdata.document_type)
        if(optionType==='edit'){
          axios.patch(`http://ec2-107-22-45-150.compute-1.amazonaws.com:8000/api/documents/document_upload/${formdata.id}/`,formData)
        .then(resp=>{
          if(resp.status===200){
            getDocsList();
            
            commonToast("success", 'document Updated successfully');
            handleCancel();
          }else{
              // setUsersData([])
              // setUploadOpen(false);
          }
      })
      .catch(error => {
          // Handle the error
          commonToast("error", "Unable to update document");
          console.error('Error making get request:', error);
        });
        }else{
        axios.post('http://ec2-107-22-45-150.compute-1.amazonaws.com:8000/api/documents/document_upload/',formData)
        .then(resp=>{
          if(resp.status===200){
            getDocsList();

            commonToast("success", 'document uploaded successfully');
            handleCancel();
          }else{
              // setUsersData([])
              // setUploadOpen(false);
          }
      })
      .catch(error => {
          commonToast("error", 'document uploaded successfully');
          // Handle the error
          console.error('Error making get request:', error);
        });}
      }else{
        commonToast("warning", 'Please Select All Fields');
      }
      }
      const handleCancel=()=>{
        setOptType('add')
        setSearchAray([])
        setSearchable(false)
      setuploadedFiles({name:'',size:''})
        setUploadOpen(false);
            setFormData((formdata)=>({
              ...formdata,
              docName:'',file:'',docDate:'',document_type:'',name:'',size:''
            }))
      }
function onFileChange(event) {
  var file = event.target.files[0]
  setFormData((formData) => ({
      ...formData,
      [event.target.name]: file,
      'docName':file.name,
      'size': file.size
  }))

  if (file) {
      // var data = {
      //     name: file.name,
      //     size: file.size,
      // }
      uploadedFiles['name']=file.name
      uploadedFiles['size']=file.size
  }
  setuploadedFiles(uploadedFiles)
}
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
// function removeUploadedFile() {
//   setuploadedFiles({name:'',size:''})
//   //uploadedFiles.splice(0,1)
//   formdata['file'] = '';
//   formdata['size'] = '';
//   formdata['docName']=''
//   $(".fileuploadBox.documentfileupload input[type='file']").val(null)
// }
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
  const handleDateChange = (date) => {
    setFormData((formData) => ({
      ...formData,
      docDate:date.target.value
      
  }))
  };
  useEffect(()=>{
    getDocsList()
  },[])
  const handleSubmitSearch = ()=>{
 let data =   documentsList.filter(item => {
      setSearchable(true)
      // Check if the provided searchId matches the item's id
      const docTypeMatch = formdata.document_type !== '' ? item.document_type === formdata.document_type : true;
  
      // Check if the provided searchName matches the item's name
      const docDateMatch = formdata.docDate !== '' ? item.document_date === formdata.docDate : true;
  
      // Return true if both conditions are met
      return docTypeMatch && docDateMatch;
    });
    setSearchAray(data)
  }
    return (
      <div style={{width:'80vw'}}>
        
      <Grid container style={{ overflowX:'hidden', marginTop:'5%', marginLeft : "3%",}}>
        <Grid item lg={6} md={6} sm={6} xs={6} style={{marginLeft:'3%'}}>
          Home / DocumentsList
        </Grid>
        <Grid item lg={6} md={6} sm={6} xs={6} style={{ marginLeft: "80%" ,marginTop:'-2%'}}>
          <Button variant="contained" color="primary" className="whitebg" onClick={()=>handleClickOpen('add','')}>
            Upload
          </Button>
        </Grid>
      <Box marginRight={'18%'} marginLeft={'3%'} marginTop={'-15%'} className="box"  >
                <StyledCard elevation={6} className="searchdiv" style={{marginTop:'15%',width:'75vw'}}>
                    <ValidatorForm
                     style={{ backgroundColor :'#272A2E',width:'100vw'}}
                        onSubmit={handleSubmitSearch} onError={() => null}
                        className="leadsearch customform">
                        <Grid container spacing={1}>
                            <Grid item lg={4} md={4} sm={12} xs={12}>
                            <label>document_type</label>
                                <AutoComplete
                                    className="dropdown"
                                    fullWidth
                                    options={docTypeOpt}
                                    
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, value) => changeDropdownValue('document_type', value)}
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
                                <div>
                                <input type="date" style={{width:'270px',height:'50px'}}
                                    onChange={(e) =>
                                    handleDateChange(e)
                                }
                                defaultValue={formdata.docDate}
                                />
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
                                        onClick={handleCancel}
                                        color="primary"
                                        style={{marginTop:'8px',marginLeft:'18px'}}
                                    >
                                        Clear
                                    </Button>
                                </div>
                            </Grid>
                        </Grid>
                    </ValidatorForm>
                </StyledCard>
                <SubTitle>documents</SubTitle>
                <Grid container spacing={5} className="folderss" style={{width:'94vw',margin:'0%',height:'600px',overflowY:'scroll'}}>
                        { (searching?searchArray:documentsList).map((item,index)=>{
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
                            <div className="singlefilefol">
                            <div className="folderfileName">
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
                                    onClick={(e) =>
                                      handleClicksubmenu(e, item)
                                  }
                                    style={{float:'right',marginRight:'-8px',marginTop:'-33px'}}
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
            
                    <ToastContainer  style={{ marginTop: '100px' }}/>
            </Box>
      </Grid>
      <Menu
        id="submenu"
        anchorEl={anchorEl}
        open={submeuopen}
        onClose={handleClosesubmenu}
        PaperProps={{
            style: {
                maxHeight: ITEM_HEIGHT * 4.5,
                width: 125,
            },
        }}
    >
        <MenuItem
            key="1"
            onClick={() =>
                handleClickOpen('view', fileSelected)
            }
        >
            <Icon
                fontSize="small"
                className="more_horiz docitem"
            >
                remove_red_eye
            </Icon>{' '}
            Details
        </MenuItem>
        <MenuItem
            key="2"
            onClick={() =>
                handleClickOpen('edit', fileSelected)
            }
        >
            <Icon
                fontSize="small"
                className="more_horiz docitem"
            >
                edit
            </Icon>{' '}
            Edit
        </MenuItem>
        </Menu>
            <Dialog
                open={uploadOPen}
                disableBackdropClick
                disableEscapeKeyDown
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                {optionType || 'Add' } {'  '}{'document'}
                </DialogTitle>
                <DialogContent>
                <StyledCard elevation={6} className="searchdiv" >
                    <ValidatorForm
                    //  style={{ backgroundColor :'#272A2E'}}
                         onError={() => null}
                        className="leadsearch customform" style={{}}>
                        <Grid container spacing={3}>
                        <Grid item lg={6} md={6} sm={12} xs={12}>
                                <label>document_type</label>
                                <AutoComplete
                                    className="dropdown"
                                    fullWidth
                                    options={docTypeOpt}
                                    disabled={optionType==='view'}
                                    getOptionLabel={(option) => option.label}
                                    onChange={(event, value) => changeDropdownValue('document_type', value)}
                                    inputValue={formdata.document_type}
                                    value={formdata.document_type}
                                    defaultValue={getSelectedItem(
                                        formdata.document_type,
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
                            <Grid item lg={6} md={6} sm={12} xs={12}>
                            <label>Date</label>
                            <div className="datediv">
                              <input type="date" style={{width:'220px',height:'50px'}}
                                    onChange={(e) =>
                                      handleDateChange(e)
                                  }
                                  disabled={optionType==='view'}
                                  defaultValue={formdata.docDate}
                                  />
                          </div>
                            </Grid>
                           
                            
                            <Grid item lg={12} md={12} sm={12} xs={12}>
                                <label>Upload</label>
                                <>
                                      <input
                                          ref={inputRef}
                                          // disabled={view}
                                          type="file"
                                          name="file"
                                          id="file"
                                          disabled={optionType==='view'}
                                          onChange={(e) =>
                                              onFileChange(e)
                                          }
                                          style={{
                                              display: 'none',
                                        }}
                                    />
                                    <div
                                        className="uploaderDiv"
                                        onClick={
                                            handleBrowseClick
                                        }
                                    >
                                        <img
                                            src={IconCloudSvg}
                                        />
                                        <Typography>
                                            Drag files to upload
                                            OR Browse
                                        </Typography>
                                    </div>
                                    <div className="single_uploadingfilesfol">
                                    <div>
                                        <span>
                                            {/* <img
                                                src={getFileIcon(
                                                    files.name
                                                )}
                                            /> */}
                                        </span>
                                        <span>
                                            {formdata.docName}
                                            <br />
                                            <span className="folderfileDetail">
                                                {formdata.size}
                                            </span>
                                        </span>
                                    </div>
                                   {optionType!=='view'&& <Icon
                                        fontSize="medium"
                                        // onClick={
                                        //     removeUploadedFile
                                        // }
                                        disabled={optionType==='view'}
                                    >
                                        delete
                                    </Icon>}
                                </div>
                                </>

                            </Grid>
                        </Grid>
                    </ValidatorForm>
                </StyledCard>
                    {/* <DialogContentText id="alert-dialog-description"></DialogContentText> */}
                </DialogContent>
                <DialogActions>
                    
                    {optionType!=='view'&&<Button color="primary" variant="contained" className="whitebg"  onClick={()=>handleUploadFile()}>
                        submit
                    </Button>}
                    <Button variant="outlined" className="whitebg" style={{ textTransform: "uppercase" }} color="primary" onClick={()=>handleCancel()}>
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>
      </div>
      
    );

}
