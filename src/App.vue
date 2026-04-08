<script setup>
import { ref } from 'vue'

// A labeled box that stores what the user types in the search box
const searchName = ref('')

// A labeled box that stores the repositories we find
const repos = ref([])

// A true/false flag - have we searched yet?
const searched = ref(false)

// A true/false flag - are we currently loading?
const loading = ref(false)

// What to do when user clicks the Search button
async function searchRepos() {
  if (!searchName.value.trim()) return
  
  loading.value = true
  searched.value = true
  repos.value = []
  
  try {
    // Ask GitHub for this user's repositories
    const response = await fetch(
      `https://api.github.com/users/${searchName.value}/repos?sort=updated&per_page=10`
    )
    
    if (!response.ok) {
      throw new Error('User not found')
    }
    
    const data = await response.json()
    
    // Save each repository with its name, description, and link
    repos.value = data.map(repo => ({
      name: repo.name,
      description: repo.description || 'No description',
      url: repo.html_url,
      stars: repo.stargazers_count,
      language: repo.language
    }))
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container">
    <h1>GitHub Scout</h1>
    <p>Find code repositories on GitHub</p>
    
    <!-- The input box - connected to searchName via v-model -->
    <div class="search-box">
      <input 
        v-model="searchName" 
        type="text" 
        placeholder="Type a GitHub username..."
        @keyup.enter="searchRepos"
      >
      <button @click="searchRepos" :disabled="loading">
        {{ loading ? 'Searching...' : 'Search' }}
      </button>
    </div>
    
    <!-- The results - shows the "photo" (repo info) -->
    <div v-if="repos.length > 0" class="results">
      <h2>Repositories for "{{ searchName }}"</h2>
      <ul>
        <li v-for="repo in repos" :key="repo.name">
          <a :href="repo.url" target="_blank">{{ repo.name }}</a>
          <span v-if="repo.language" class="badge">{{ repo.language }}</span>
          <span v-if="repo.stars" class="stars">★ {{ repo.stars }}</span>
          <p>{{ repo.description }}</p>
        </li>
      </ul>
    </div>
    
    <!-- No results message -->
    <p v-else-if="searched && !loading" class="no-results">
      No repositories found for "{{ searchName }}"
    </p>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

.search-box {
  display: flex;
  gap: 0.5rem;
  margin: 1rem 0;
}

input {
  flex: 1;
  padding: 0.75rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background: #999;
  cursor: not-allowed;
}

.results ul {
  list-style: none;
  padding: 0;
}

.results li {
  padding: 1rem;
  margin: 0.5rem 0;
  border: 1px solid #eee;
  border-radius: 4px;
}

.results a {
  font-size: 1.1rem;
  font-weight: bold;
  color: #42b883;
  text-decoration: none;
}

.results a:hover {
  text-decoration: underline;
}

.badge {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  margin-left: 0.5rem;
  font-size: 0.75rem;
  background: #e0e0e0;
  border-radius: 3px;
}

.stars {
  margin-left: 0.5rem;
  color: #f5a623;
}

.no-results {
  color: #666;
  font-style: italic;
}
</style>