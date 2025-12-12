class Cell{
    constructor(x,y,obstical) {
        this.x = x
        this.y = y
        this.obstical = obstical
        this.pathCount = null;
    }

    draw(ctx, cellWidth) {
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 1;

        const px = this.x * cellWidth
        const py = this.y * cellWidth

        if (this.obstical) {
            ctx.fillStyle = "#000000"
            ctx.fillRect(px,py,cellWidth,cellWidth);
        }
        if (this.pathCount && !this.obstical) {
            ctx.fillStyle = "#ff0000";
            ctx.font = "16px Arial";
            ctx.textAlign = "center";
            ctx.testBaseline = "middle";
            ctx.fillText(this.pathCount, px + cellWidth/2, py + cellWidth/2)
        }

        ctx.strokeRect(px,py, cellWidth, cellWidth);
    }
}

class Grid{
    constructor(cols,rows, canvas) {
        this.grid = [];
        this.cols = cols;
        this.rows = rows;
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.cellWidth = canvas.width / cols;
        this.obsticalSet = new Set([
            "3,0",
            "9,0",
            "1,1",
            "5,1",
            "2,2",
            "7,2",
            "11,2",
            "4,3"
        ])
    }


    initializeGrid() {
        for (let i = 0; i < this.rows; i++) {
            this.grid.push([]);
            for (let j = 0; j < this.cols; j++) {
                let obstical = false;
                //Check to see if the current cell should be an obstical
                if (this.obsticalSet.has(`${j},${i}`)) {
                    obstical = true;
                }
                this.grid[i].push(new Cell(j,i,obstical));
            }

        }
    }
    draw() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                this.grid[i][j].draw(this.ctx, this.cellWidth)
            }
        }
    }

    countGridPaths(x,y) {
         //Get the cell
        const cell = this.grid[y][x];

        // Obstacle Check
        if (cell.obstical) {
            cell.pathCount = 0
            return cell.pathCount;
        };

        // Starting position
        if (x === 0 && y === 0) {
            cell.pathCount = 1;
            return 1;
        }

        // Check to see if we have already calculated this cell
        if (cell.pathCount !== null) {
            return cell.pathCount;
        }

        //Recursion
        //Can only move right ()

        let fromTop = 0;
        let fromLeft = 0;

        if (y > 0) {
            fromTop = this.countGridPaths(x,y-1);
        }

        if (x > 0) {
            fromLeft = this.countGridPaths(x-1,y)
        }

        //Store the result in the cell
        cell.pathCount = fromLeft + fromTop
        return cell.pathCount;
    }

    calculateAllPaths() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                this.countGridPaths(j, i);

            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    const grid = new Grid(12,5,canvas)

    grid.initializeGrid()
    console.log(grid.grid)

    grid.calculateAllPaths()
    grid.draw()
    console.log(grid.grid)
})

