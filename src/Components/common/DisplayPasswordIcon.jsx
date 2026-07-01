import { useState } from 'react';
import { InputAdornment, IconButton } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

export const DisplayPasswordIcon = () => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? VisibilityIcon : VisibilityOffIcon;
  return (
    <InputAdornment position='end'>
      <IconButton
        disableRipple={true}
        edge='end'
        onClick={() => setIsVisible(!isVisible)}
        sx={{ '&:focus': { outline: 'none' } }}
      >
        <Icon />
      </IconButton>
    </InputAdornment>
  );
};
