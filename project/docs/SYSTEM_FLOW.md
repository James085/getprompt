# 🔄 GetPrompt System Flow

## 📱 User Journey Flow

```mermaid
graph TD
    A[User visits GetPrompt] --> B[Views landing page]
    B --> C[Reads example transformations]
    C --> D[Enters simple prompt]
    D --> E[Selects tone preference]
    E --> F[Clicks 'Enhance Prompt']
    F --> G[Loading animation shows]
    G --> H[Enhanced prompt appears]
    H --> I[User copies enhanced prompt]
    I --> J[Uses with ChatGPT/AI]
    
    H --> K[Prompt saved to history]
    K --> L[User can view history]
    L --> M[Reuse previous prompts]
```

## 🔧 Technical Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant O as OpenAI
    participant D as Database
    
    U->>F: Enter prompt + select tone
    F->>F: Validate input locally
    F->>B: POST /api/improve
    B->>B: Validate request
    B->>B: Apply rate limiting
    B->>O: Send to GPT-4 API
    O->>B: Return enhanced prompt
    B->>D: Save prompt pair
    B->>F: Return enhanced prompt
    F->>F: Update UI state
    F->>U: Display enhanced prompt
    U->>F: Click copy button
    F->>F: Copy to clipboard
```

## 🏗️ Component Architecture

```mermaid
graph TB
    App --> Header
    App --> HeroSection
    App --> MainContent
    App --> Sidebar
    App --> FeaturesSection
    
    Header --> Logo
    Header --> HistoryToggle
    
    MainContent --> InputSection
    MainContent --> ResultSection
    
    InputSection --> PromptTextarea
    InputSection --> ToneSelector
    InputSection --> GenerateButton
    
    ResultSection --> EnhancedPrompt
    ResultSection --> CopyButton
    
    Sidebar --> HistoryPanel
    Sidebar --> ExamplesPanel
```

## 🔄 State Management Flow

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Inputting: User types
    Inputting --> ToneSelection: Select tone
    ToneSelection --> Processing: Click generate
    Processing --> Success: API success
    Processing --> Error: API error
    Success --> Copying: Click copy
    Copying --> Idle: Copy complete
    Error --> Idle: Try again
    Success --> ViewingHistory: View history
    ViewingHistory --> Idle: Back to main
```

## 🌐 API Request/Response Flow

### Enhance Prompt Flow
```javascript
// 1. Frontend Request
{
  method: 'POST',
  url: '/api/improve',
  body: {
    userPrompt: "Tell me about rockets",
    tone: "expert",
    userId: "user123"
  }
}

// 2. Backend Processing
- Validate input
- Check rate limits
- Call OpenAI API
- Save to database
- Return response

// 3. Frontend Response
{
  originalPrompt: "Tell me about rockets",
  improvedPrompt: "Act as an aerospace engineer...",
  tone: "expert",
  timestamp: "2024-01-15T10:30:00.000Z"
}
```

## 🔐 Security Flow

```mermaid
graph LR
    A[Request] --> B[Rate Limiting]
    B --> C[CORS Check]
    C --> D[Input Validation]
    D --> E[Sanitization]
    E --> F[API Key Check]
    F --> G[Process Request]
    G --> H[Response]
```

## 📊 Database Operations Flow

```mermaid
graph TD
    A[API Request] --> B[Validate Data]
    B --> C[Create Prompt Document]
    C --> D[Save to MongoDB]
    D --> E[Index by userId]
    E --> F[Return Success]
    
    G[History Request] --> H[Query by userId]
    H --> I[Sort by createdAt]
    I --> J[Limit results]
    J --> K[Return history]
```

This system flow documentation shows exactly how data moves through GetPrompt from user interaction to final result.