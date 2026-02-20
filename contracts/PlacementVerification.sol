// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PlacementVerification {

    struct Placement {
        string studentName;
        string company;
        string salary;
        string pdfHash;
    }

    mapping(string => Placement) public placements;

    function addPlacement(
        string memory regNo,
        string memory studentName,
        string memory company,
        string memory salary,
        string memory pdfHash
    ) public {
        placements[regNo] = Placement(
            studentName,
            company,
            salary,
            pdfHash
        );
    }

    function verifyPlacement(string memory regNo)
        public
        view
        returns (
            string memory,
            string memory,
            string memory,
            string memory
        )
    {
        Placement memory p = placements[regNo];
        return (
            p.studentName,
            p.company,
            p.salary,
            p.pdfHash
        );
    }
}