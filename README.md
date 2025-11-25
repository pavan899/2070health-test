# 2070 Health task

Next JS, Typescript application for optimized and stable page load further improving the page loading on LCP, Optimizing assets. Dynamic rendering of the elements **(Blocks)** based on the JSON response from Next API

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Folder Structure](#folder-structure)

---

## Features

- **Optimized images**
- **SSR**
- **Dynamic Component Rendering**
- **Preloading Assets (External Image Cacheing)**
- **Readability and Accessibility**

---

## Prerequisites

Ensure you have the following installed:

- **Node.js**: v20 or higher
- **Git**: Installed locally (any)

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/pavan899/2070health-test.git
cd test-app
```

### Install Dependancies

```bash
npm install
```
## Running the Application

### Dev Mode

```bash
npm run dev
```
### Open URL and go to path

```bash
http://localhost:3000/blog/123
```

## Folder Structure

```
public/
src/
 |--app/            # Root application folder
 	|--api/            # Next API Root Folder
	 |--blog/            # mani APplication blog route
		|--[slug]/            # slug for capturing id
			|--page.tsx            # Main Page SSR for blog/<123> path
 |--components/     # Global reusable Components
    |--ctabanner.component.tsx            # CTA Banner Dynamic Component
	|--PostPageClient.tsx            # Blog Client-side page for static-rendering
	|--richtext.component.tsx            # Rich-text Dynamic Component
 |--dynamic-components/         # Dynamic Component rendering component
    |--index.tsx
 |--types/
    |--global-types.ts            # All Global Types
package.json
ts-config.json
next.config.ts  # Next Build Configuration
```
