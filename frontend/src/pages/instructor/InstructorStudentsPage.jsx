import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  TextField,
  InputAdornment,
  CircularProgress
} from '@mui/material';
import { Search, Group } from '@mui/icons-material';
import api from '../../services/api';

const InstructorStudentsPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/instructor/students')
      .then((res) => {
        if (res.data.success) {
          setEnrollments(res.data.enrollments || []);
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = enrollments.filter((enr) => {
    const term = search.toLowerCase();
    return (
      enr.user?.name?.toLowerCase().includes(term) ||
      enr.user?.email?.toLowerCase().includes(term) ||
      enr.course?.title?.toLowerCase().includes(term)
    );
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f172a' }}>
            Enrolled Students Roster
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View student directory across all your authored courses.
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Filter by student name, email, or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 320 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: '#94a3b8' }} />
              </InputAdornment>
            )
          }}
        />
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : filtered.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: 4, backgroundColor: '#ffffff' }}>
          <Group sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            No students found.
          </Typography>
        </Card>
      ) : (
        <Card sx={{ borderRadius: 4, backgroundColor: '#ffffff', overflow: 'hidden' }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Student Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Email Address</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Contact Phone</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Enrolled Course</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Date Enrolled</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((enr) => (
                  <TableRow key={enr.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar src={enr.user?.avatar} sx={{ width: 36, height: 36 }} />
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {enr.user?.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{enr.user?.email}</TableCell>
                    <TableCell>{enr.user?.phone || '—'}</TableCell>
                    <TableCell sx={{ fontWeight: 600, color: '#2563eb' }}>
                      {enr.course?.title}
                    </TableCell>
                    <TableCell>{new Date(enr.enrolledAt).toLocaleDateString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}
    </Box>
  );
};

export default InstructorStudentsPage;
