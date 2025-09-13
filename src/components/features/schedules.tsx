import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { classSchedules } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export default function Schedules() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Class Schedule</CardTitle>
        <CardDescription>
          Here is your weekly class schedule for the current semester.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Course</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Instructor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classSchedules.map((schedule) => (
                <TableRow key={schedule.id}>
                  <TableCell className="font-medium">
                    {schedule.courseName}
                    <div className="text-sm text-muted-foreground">{schedule.courseCode}</div>
                  </TableCell>
                  <TableCell>{schedule.time}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {schedule.day.split(',').map(day => (
                        <Badge key={day} variant="secondary">{day.trim()}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>{schedule.location}</TableCell>
                  <TableCell>{schedule.instructor}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
