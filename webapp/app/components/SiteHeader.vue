<template>
    <header class="global-header">
        <div class="main-header">
            <DuckLogo />
            <h1 class="header_title">Gerenciador de Projetos</h1>
        </div>
        <div class="search-form">
            <SiteSearch />
        </div>
    </header>
</template>

<style scoped>
.global-header {
    height: 80px;
    background: #1C1930;
    color: #FFFFFF;
    border: 1px solid #000000;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
    width: 100vw;
    display: grid;
    grid-template-columns: calc(100% - 100px) 40px;
    align-items: center;
    padding: 0 40px;
}

.main-header {
    display: flex;
    place-items: center;
    place-content: center;
    gap: 12px;
}

.header_title {
    font-size: 18px;
    font-weight: 400;
    max-width: 110px;
}
</style>