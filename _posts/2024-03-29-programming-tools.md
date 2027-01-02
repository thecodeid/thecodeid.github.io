---
layout: post
title: "Programming Tools"
date: 2024-03-29 14:45:00 +0700
tags:
  - blog
  - tech
  - technology
excerpt: "The six kinds of tools I use most for app development: editor, version control, database, API testing, browser, and virtualization."
nav_active: /blog/
body_class: site-body
cover_image: /assets/img/blog/programming-tools.png
stylesheets:
  - /assets/css/blog.css
---

Do you ever think what and how programmers create their app? Here i will tell you what programmer usually use for development an application.

Actually, there are many tools out there. But i will tell you most important tools i usually use for my app development. And i will breakdown into 6 categories

1. Text Editor / IDE
2. Version Control
3. Database
4. API Testing
5. Browser
6. Virtualization

## 1. Text Editor / IDE

First of all text editor & IDE. They're totally different.

Where text editor is a program used for editing plain text files. And IDE / Integrated Development Environtment is a software application for edit source code.

From here, we can make a conclusion that text editor and IDE has totally different type of application

Text editors are often provided with operating systems or software development packages, and can be used to change configuration files and programming language source code. Examples of text editors include Notepad++, Sublime Text, VS Code, etc.

Integrated Development Environment (IDE) is a software application that provides comprehensive facilities to computer programmers for software development. An IDE normally have build automation tools and a debugger. Most modern IDEs have intelligent code completion. Examples of IDEs include Eclipse, NetBeans, and Visual Studio.

I use Visual Studio Code for my text editor. It is very lightweight and has many features. It has many extensions that can be installed to make it more powerful. I use it for my perl, python, and other programming languages. It has built-in terminal, git, and many other features. It is free and open source. You can download it from <https://code.visualstudio.com/> or you can click link in description

## 2. Version Control

I use Git for my version control.

### Why Git?

Git is a **distributed version control system (DVCS)**. This means that unlike older centralized systems, each developer has a complete copy of the entire codebase (repository) on their machine. This allows for:

- **Offline development:** You can work on your code even without an internet connection.
- **Collaboration:** Multiple developers can work on the same project simultaneously and easily merge their changes.
- **Branching:** You can create branches to experiment with new features or bug fixes without affecting the main codebase.

### Using Git with GitHub

While Git is the powerful engine under the hood, GitHub is a popular web-based platform for hosting Git repositories. It provides a user-friendly interface for managing your code, collaborating with others, and showcasing your projects.

Here's my workflow for Version Control:

1. **Initialize a Git repository:** I use the git init command to create a new Git repository in my project directory.
2. **Stage changes:** As I work on my code, I use the git add command to stage specific files or changes that I want to track in the version control system.
3. **Commit changes:** Once I'm satisfied with the staged changes, I use the git commit command to create a snapshot of the code with a descriptive message.
4. **Push to GitHub:** When I'm ready to share my changes or collaborate with others, I use the git push command to upload my local repository to my remote repository hosted on GitHub.

### Benefits of using Git and GitHub:

- **Track code history:** You can easily see how your code has evolved over time and revert back to previous versions if needed.
- **Collaboration:** Git and GitHub make it easy for multiple developers to work on the same project simultaneously and merge their changes.
- **Open source contribution:** GitHub is a great platform for sharing your code with the world and contributing to open-source projects.

By incorporating Git and GitHub into your workflow, you can ensure a smooth and efficient development process, especially when collaborating with others.

## 3. Database

Now, let's talk about databases. Databases are essential for storing and managing application data. There are many different types of databases available, each with its own strengths and weaknesses. Here are a few common types:

- **Relational Databases:** These are the most common type of database, and they organize data into tables with rows and columns. Examples include MySQL, PostgreSQL, and Microsoft SQL Server.
- **NoSQL Databases:** These databases are more flexible than relational databases and are often used for storing unstructured or large data sets. Examples include MongoDB and Cassandra.

The choice of database depends on the specific needs of your application.

## 4. API Testing

Testing is a crucial part of the development process. APIs (Application Programming Interfaces) are a way for different software components to communicate with each other. Therefore, it's important to ensure that your application interacts with external APIs correctly. Here are some common tools used for API testing:

- **Postman:** This is a popular tool for making API requests and inspecting responses.
- **SoapUI:** This is another popular tool for testing web services and APIs.

## 5. Browser

While it might seem obvious, browsers are essential tools for programmers. We use them to:

- **Develop web applications:** Browsers allow us to see how our web applications look and function in a real-world setting.
- **Test web applications:** We can use browser developer tools to inspect the code, network requests, and performance of our web applications.
- **Research and learn:** Browsers are invaluable resources for programmers to research new technologies, find solutions to problems, and access documentation.

## 6. Virtualization

Virtualization allows us to run multiple operating systems on a single physical machine. This can be helpful for:

- **Testing applications on different operating systems:** Without needing multiple physical machines.
- **Developing applications that require specific operating systems:** You can create virtual machines with the necessary OS for development.

There are several popular virtualization tools available, such as VirtualBox and VMware Workstation Player.

## Conclusion

These are just some of the most important tools that programmers use for application development. The specific tools you'll use will depend on the type of application you're developing, your programming language preferences, and your personal workflow.
