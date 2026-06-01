import React, { useContext } from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { AppBar, Dialog, IconButton, Toolbar, Typography } from '@mui/material';
import Slide from '@mui/material/Slide';
import { useState } from 'react';
import { useEffect } from 'react';
import DataContext from '../../context/DataContext';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
const Viewdocument = ({ viewImage, viewImageName, open, handleClose,fileLable }) => {
  const { t } = useContext(DataContext)
  const [format, setFormat] = useState('')

  useEffect(() => {
    if (viewImageName) {
      var name = viewImageName.split('.')
      setFormat(name[1])      
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewImageName])

  return (
    <Dialog
      fullScreen
      open={open}
      onClose={handleClose}
      TransitionComponent={Transition}
    >
      <AppBar sx={{ position: 'relative', backgroundColor: '#475569', boxShadow: '0px 0px 5px gainsboro' }}>
        <Toolbar>
          <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
          {fileLable}
          </Typography>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleClose}
            aria-label="close"
          >
            <CloseIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      {
        (format === 'png' || format === 'jpg' || format === 'jpeg') && (
          <iframe title="View Document" className='text-center ' src={`data:image/jpeg;base64,${viewImage}`} width="100%" height="100%" />
        )
      }
      {
        (format === 'pdf') && (
          <iframe title="View Document" className='text-center ' src={`data:application/pdf;base64,${viewImage}`} width="100%" height="100%" />
        )
      }
    </Dialog>
  )
}

export default Viewdocument