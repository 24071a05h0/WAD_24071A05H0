import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class ResultServlet extends HttpServlet {

    public void doPost(HttpServletRequest request,
                       HttpServletResponse response)
                       throws ServletException, IOException {

        response.setContentType("text/html");

        PrintWriter out = response.getWriter();

        // Getting values from HTML form
        String name = request.getParameter("sname");

        int m1 = Integer.parseInt(request.getParameter("m1"));
        int m2 = Integer.parseInt(request.getParameter("m2"));
        int m3 = Integer.parseInt(request.getParameter("m3"));
        int m4 = Integer.parseInt(request.getParameter("m4"));
        int m5 = Integer.parseInt(request.getParameter("m5"));

        // Calculating total and percentage
        int total = m1 + m2 + m3 + m4 + m5;

        double percentage = total / 5.0;

        String result;

        // Pass or Fail
        if (percentage >= 35) {
            result = "PASS";
        } else {
            result = "FAIL";
        }

        // Display output
        out.println("<html>");
        out.println("<head>");
        out.println("<title>Result Page</title>");
        out.println("</head>");

        out.println("<body>");

        out.println("<center>");

        out.println("<h2>Student Result</h2>");

        out.println("<h3>Name : " + name + "</h3>");
        out.println("<h3>Total Marks : " + total + "</h3>");
        out.println("<h3>Percentage : " + percentage + "%</h3>");
        out.println("<h3>Result : " + result + "</h3>");

        out.println("</center>");

        out.println("<br><br><hr>");

        out.println("<footer style='text-align:center;'>");
       
        out.println("<h4>Copyright 2026 24071A05H0. All Rights Reserved.</h4>");
        out.println("</footer>");

        out.println("</body>");
        out.println("</html>");
    }
}