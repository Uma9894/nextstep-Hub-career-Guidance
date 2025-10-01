import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Chip,
  IconButton,
  Alert,
  Snackbar,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { AccessTime, Notifications, Close } from '@mui/icons-material';

const CourseScheduler = ({ open, onClose, course }) => {
  const [days, setDays] = useState([]);
  const [time, setTime] = useState('');
  const [notifications, setNotifications] = useState({
    email: false,
    browser: true,
    reminder: true,
  });
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const handleDayChange = (event) => {
    setDays(event.target.value);
  };

  const handleTimeChange = (event) => {
    setTime(event.target.value);
  };

  const handleNotificationChange = (type) => (event) => {
    setNotifications({
      ...notifications,
      [type]: event.target.checked,
    });
  };

  const handleSave = () => {
    if (!course) return;

    const schedule = {
      days,
      time,
      notifications,
      courseId: course.id,
      courseTitle: course.title,
    };

    // Save to localStorage
    const savedSchedules = JSON.parse(localStorage.getItem('scheduledCourses') || '{}');
    savedSchedules[course.id] = schedule;
    localStorage.setItem('scheduledCourses', JSON.stringify(savedSchedules));

    // Save notification settings
    const notificationSettings = JSON.parse(localStorage.getItem('notificationSettings') || '{}');
    notificationSettings[course.id] = notifications;
    localStorage.setItem('notificationSettings', JSON.stringify(notificationSettings));

    setNotificationMessage('Schedule saved successfully!');
    setNotificationOpen(true);
    onClose();
  };

  const handleNotificationClose = () => {
    setNotificationOpen(false);
  };

  if (!open) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Schedule Course</Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            {course?.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {course?.description}
          </Typography>
        </Box>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Select Days</InputLabel>
          <Select
            multiple
            value={days}
            onChange={handleDayChange}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} />
                ))}
              </Box>
            )}
          >
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
              <MenuItem key={day} value={day}>
                {day}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          type="time"
          label="Select Time"
          value={time}
          onChange={handleTimeChange}
          InputLabelProps={{
            shrink: true,
          }}
          inputProps={{
            step: 300, // 5 min
          }}
          sx={{ mb: 3 }}
        />

        <Typography variant="subtitle1" gutterBottom>
          Notification Settings
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox
                checked={notifications.email}
                onChange={handleNotificationChange('email')}
              />
            }
            label="Email Notifications"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={notifications.browser}
                onChange={handleNotificationChange('browser')}
              />
            }
            label="Browser Notifications"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={notifications.reminder}
                onChange={handleNotificationChange('reminder')}
              />
            }
            label="Reminder Before Class"
          />
        </FormGroup>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Save Schedule
        </Button>
      </DialogActions>

      <Snackbar
        open={notificationOpen}
        autoHideDuration={6000}
        onClose={handleNotificationClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleNotificationClose} 
          severity={notificationMessage.includes('successfully') ? 'success' : 'error'}
          sx={{ width: '100%' }}
        >
          {notificationMessage}
        </Alert>
      </Snackbar>
    </Dialog>
  );
};

export default CourseScheduler;