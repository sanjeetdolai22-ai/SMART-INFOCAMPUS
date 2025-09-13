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
import { cn } from "@/lib/utils";

const dayColorMap: { [key: string]: string } = {
  Monday: "bg-red-100 text-red-800 border-red-200",
  Tuesday: "bg-green-100 text-green-800 border-green-200",
  Wednesday: "bg-blue-100 text-blue-800 border-blue-200",
  Thursday: "bg-yellow-100 text-yellow-800 border-yellow-200",
  Friday: "bg-purple-100 text-purple-800 border-purple-200",
  Saturday: "bg-pink-100 text-pink-800 border-pink-200",
  Sunday: "bg-indigo-100 text-indigo-800 border-indigo-200",
};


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
                      {schedule.day.split(',').map(day => {
                        const trimmedDay = day.trim();
                        return (
                          <Badge 
                            key={day} 
                            variant="outline"
                            className={cn("font-semibold", dayColorMap[trimmedDay] || 'bg-gray-100 text-gray-800 border-gray-200')}
                          >
                            {trimmedDay}
                          </Badge>
                        );
                      })}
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
