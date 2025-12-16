const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/bishal7448');
    const data = await response.json();
    return data;
}

export { githubInfoLoader }
