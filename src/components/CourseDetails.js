import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Tabs,
  Tab,
  Paper,
} from '@mui/material';
import {
  School,
  AccessTime,
  Notifications,
  Schedule,
  Info,
  Link,
  Star,
  People,
  Language,
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import CourseScheduler from './CourseScheduler';

const CourseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { course } = location.state || {};
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [platformCourses, setPlatformCourses] = useState([]);

  useEffect(() => {
    if (course) {
      // Simulate fetching platform-specific courses
      const mockPlatformCourses = [
        {
          platform: 'Coursera',
          title: `${course.title} Specialization`,
          rating: 4.8,
          students: '50K+',
          duration: '4 months',
          level: course.level,
          url: course.enrollmentUrl,
        },
        {
          platform: 'Udemy',
          title: `Complete ${course.title} Course`,
          rating: 4.6,
          students: '30K+',
          duration: '30 hours',
          level: course.level,
          url: 'https://www.udemy.com/course/complete-course',
        },
        {
          platform: 'edX',
          title: `${course.title} Professional Certificate`,
          rating: 4.7,
          students: '25K+',
          duration: '6 months',
          level: course.level,
          url: 'https://www.edx.org/professional-certificate',
        },
      ];
      setPlatformCourses(mockPlatformCourses);
    }
  }, [course]);

  if (!course) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h5">Course not found</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Box>
    );
  }

  const handleScheduleClick = () => {
    setSchedulerOpen(true);
  };

  const handleSchedulerClose = () => {
    setSchedulerOpen(false);
  };

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Button
        onClick={() => navigate(-1)}
        startIcon={<Info />}
        sx={{ mb: 3 }}
      >
        Back to Career Path
      </Button>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h4" gutterBottom>
                {course.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {course.description}
              </Typography>

              <Box sx={{ mb: 3 }}>
                <Chip
                  icon={<AccessTime />}
                  label={`${course.duration}`}
                  sx={{ mr: 1 }}
                />
                <Chip
                  icon={<School />}
                  label={course.level}
                  color="primary"
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Button
                  variant="contained"
                  startIcon={<School />}
                  onClick={() => window.open(course.enrollmentUrl, '_blank')}
                  sx={{ mr: 2 }}
                >
                  Enroll Now
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Schedule />}
                  onClick={handleScheduleClick}
                >
                  Schedule Study Time
                </Button>
              </Box>

              <Divider sx={{ my: 3 }} />

              <Tabs value={selectedTab} onChange={handleTabChange}>
                <Tab label="Course Details" />
                <Tab label="Similar Courses" />
                <Tab label="Schedule" />
              </Tabs>

              {selectedTab === 0 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Course Overview
                  </Typography>
                  <List>
                    <ListItem>
                      <ListItemIcon>
                        <AccessTime />
                      </ListItemIcon>
                      <ListItemText
                        primary="Duration"
                        secondary={course.duration}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <School />
                      </ListItemIcon>
                      <ListItemText
                        primary="Level"
                        secondary={course.level}
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>
                        <Language />
                      </ListItemIcon>
                      <ListItemText
                        primary="Language"
                        secondary="English"
                      />
                    </ListItem>
                  </List>
                </Box>
              )}

              {selectedTab === 1 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Similar Courses on Other Platforms
                  </Typography>
                  <Grid container spacing={2}>
                    {platformCourses.map((platformCourse, index) => (
                      <Grid item xs={12} key={index}>
                        <Paper sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="h6">{platformCourse.title}</Typography>
                            <Chip
                              label={platformCourse.platform}
                              color="primary"
                              size="small"
                            />
                          </Box>
                          <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                            <Chip
                              icon={<Star />}
                              label={`${platformCourse.rating}/5`}
                              size="small"
                            />
                            <Chip
                              icon={<People />}
                              label={platformCourse.students}
                              size="small"
                            />
                            <Chip
                              icon={<AccessTime />}
                              label={platformCourse.duration}
                              size="small"
                            />
                          </Box>
                          <Button
                            startIcon={<Link />}
                            onClick={() => window.open(platformCourse.url, '_blank')}
                            sx={{ mt: 2 }}
                          >
                            View on {platformCourse.platform}
                          </Button>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}

              {selectedTab === 2 && (
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Study Schedule
                  </Typography>
                  {course.schedule ? (
                    <List>
                      {course.schedule.days.map((day, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <AccessTime />
                          </ListItemIcon>
                          <ListItemText
                            primary={day}
                            secondary={`${course.schedule.time} (${course.schedule.duration})`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <Typography color="text.secondary">
                      No schedule set yet. Click the "Schedule Study Time" button to set up your study schedule.
                    </Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Course Highlights
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <Star />
                  </ListItemIcon>
                  <ListItemText
                    primary="Industry-Recognized"
                    secondary="Certificate upon completion"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <People />
                  </ListItemIcon>
                  <ListItemText
                    primary="Community"
                    secondary="Join a community of learners"
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <AccessTime />
                  </ListItemIcon>
                  <ListItemText
                    primary="Flexible Learning"
                    secondary="Learn at your own pace"
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <CourseScheduler
        open={schedulerOpen}
        onClose={handleSchedulerClose}
        course={course}
      />
    </Box>
  );
};

export default CourseDetails; 